"use client";

import {
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
	useSyncExternalStore,
	type CSSProperties,
} from "react";
import { Button, Text, Title, UnstyledButton } from "@mantine/core";
import { IconArrowLeft, IconArrowRight, IconCheck, IconSparkles } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { DnaHelix, StudentLoading } from "@/components/shared";
import { OPTION_LETTERS, STORAGE_KEYS } from "@/constants/app";
import { ROUTES } from "@/constants/routes";
import { useQuiz, useSubmitQuiz } from "@/features/quiz/client/hooks";
import type { QuizQuestion } from "@/features/quiz/types";
import { HttpError } from "@/lib/http";
import { playSfx } from "@/lib/sound";
import classes from "./QuizScreen.module.css";

const MIN_DECODE_MS = 1550;

const SUBMIT_ERROR_KEYS: Record<string, string> = {
	retake_disabled: "retakeDisabledError",
	account_locked: "accountLockedError",
	unauthorized: "sessionExpiredError",
	invalid_submission: "quizChangedError",
};

function getSubmitErrorCode(error: unknown): string | null {
	if (
		error instanceof HttpError &&
		error.data &&
		typeof error.data === "object" &&
		"code" in error.data
	) {
		return String((error.data as { code?: unknown }).code);
	}
	return null;
}

// Bài đang làm dở giữ trong sessionStorage để tải lại trang không mất. Kèm mssv vì điện thoại có thể dùng chung.
function saveProgress(mssv: string, selected: number[]) {
	try {
		sessionStorage.setItem(STORAGE_KEYS.QUIZ_PROGRESS, JSON.stringify({ mssv, selected }));
	} catch {
		// Trình duyệt chặn lưu trữ: vẫn làm bài bình thường, chỉ không giữ được khi tải lại
	}
}

function clearProgress() {
	try {
		sessionStorage.removeItem(STORAGE_KEYS.QUIZ_PROGRESS);
	} catch {}
}

// Chỉ lấy lại các câu đầu còn khớp với bộ đề hiện tại (admin có thể vừa sửa câu hỏi)
function loadProgress(mssv: string, questions: QuizQuestion[]): number[] {
	try {
		const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEYS.QUIZ_PROGRESS) ?? "null");
		if (saved?.mssv !== mssv || !Array.isArray(saved.selected)) return [];
		const firstMismatch = questions.findIndex(
			(q, i) => !q.dap_an.some((option) => option.id_dap_an === saved.selected[i])
		);
		return saved.selected.slice(0, firstMismatch === -1 ? questions.length : firstMismatch);
	} catch {
		return [];
	}
}

export function QuizScreen({ mssv }: { mssv: string }) {
	const t = useTranslations("quiz");
	const { data: questions = [], dataUpdatedAt, isError, isFetching, refetch } = useQuiz();
	// Server không đọc được bài làm dở trong trình duyệt nên chỉ dựng câu hỏi sau khi hydrate
	const hydrated = useSyncExternalStore(
		() => () => {},
		() => true,
		() => false
	);

	if (isError) {
		return (
			<div className={classes.screen}>
				<Text className={classes.note}>{t("loadError")}</Text>
				<Button variant="default" loading={isFetching} onClick={() => refetch()}>
					{t("retry")}
				</Button>
			</div>
		);
	}

	if (!hydrated) return <StudentLoading />;

	if (questions.length === 0) {
		return (
			<div className={classes.screen}>
				<Text className={classes.note}>{t("emptyQuiz")}</Text>
			</div>
		);
	}

	// key: tải lại bộ đề thì dựng lại từ đầu, đọc lại phần bài làm còn khớp
	return (
		<QuizPlayer
			key={dataUpdatedAt}
			mssv={mssv}
			questions={questions}
			reloading={isFetching}
			onReload={() => refetch()}
		/>
	);
}

type QuizPlayerProps = {
	mssv: string;
	questions: QuizQuestion[];
	reloading: boolean;
	onReload: () => void;
};

function QuizPlayer({ mssv, questions, reloading, onReload }: QuizPlayerProps) {
	const t = useTranslations("quiz");
	const router = useRouter();
	const submitMutation = useSubmitQuiz();

	const [selected, setSelected] = useState(() => loadProgress(mssv, questions)); // id_dap_an theo thứ tự câu
	const [index, setIndex] = useState(() => Math.min(selected.length, questions.length - 1));
	const [direction, setDirection] = useState<"forward" | "backward">("forward");
	const [decoding, setDecoding] = useState(false);
	const submittedRef = useRef(false);

	// Next (cacheComponents) chỉ ẩn trang chứ không huỷ khi chuyển trang, nên state còn nguyên.
	// Nộp xong thì dọn lúc trang bị ẩn, để "Làm lại" bắt đầu từ câu 1 thay vì kẹt ở màn giải mã.
	useLayoutEffect(
		() => () => {
			if (!submittedRef.current) return;
			submittedRef.current = false;
			setSelected([]);
			setIndex(0);
			setDecoding(false);
		},
		[]
	);

	const question = questions[index];
	const chosen = selected[index];
	const isLast = index === questions.length - 1;
	const answeredCount = selected.filter((id) => id !== undefined).length;
	// Câu xa nhất được nhảy tới: câu chưa trả lời đầu tiên
	const firstUnanswered = questions.findIndex((_, i) => selected[i] === undefined);
	const reachable = firstUnanswered === -1 ? questions.length - 1 : firstUnanswered;

	function choose(optionId: number) {
		const updated = [...selected];
		updated[index] = optionId;
		setSelected(updated);
		saveProgress(mssv, updated);
	}

	async function submitAnswers() {
		if (decoding) return;
		setDecoding(true);
		playSfx("decode");
		const waitMinDecode = new Promise((resolve) => setTimeout(resolve, MIN_DECODE_MS));
		try {
			await Promise.all([submitMutation.mutateAsync({ selected }), waitMinDecode]);
			clearProgress();
			submittedRef.current = true;
			router.push(ROUTES.RESULT);
		} catch {
			setDecoding(false);
		}
	}

	function next() {
		if (chosen === undefined || decoding) return;
		if (isLast) {
			void submitAnswers();
		} else {
			jumpTo(index + 1);
		}
	}

	function back() {
		if (index > 0) jumpTo(index - 1);
	}

	function jumpTo(targetIndex: number) {
		if (targetIndex === index || decoding) return;
		setDirection(targetIndex > index ? "forward" : "backward");
		setIndex(targetIndex);
		// Đáp án dài phải cuộn: qua câu mới luôn bắt đầu từ đầu câu hỏi
		window.scrollTo({ top: 0, behavior: "instant" });
	}

	// Phím 1–4 / A–D chọn đáp án, Enter hoặc → qua câu tiếp, ← về câu trước.
	// Bấm chuột đã có tiếng qua data-sfx (StudentSound); bàn phím không tạo click nên phát ở đây.
	useEffect(() => {
		if (decoding) return;
		function onKey(event: KeyboardEvent) {
			if (event.metaKey || event.ctrlKey || event.altKey) return;
			if (event.key === "Enter" && event.target instanceof HTMLButtonElement) {
				// Enter trên nút Câu trước/Câu tiếp/vạch tiến trình: để nút tự xử lý (đã có tiếng).
				// Trên đáp án vừa bấm (còn giữ focus): chặn click lặp lại, Enter nghĩa là qua câu tiếp.
				if (event.target.getAttribute("role") !== "radio") return;
				event.preventDefault();
			}
			if (event.key === "Enter" || event.key === "ArrowRight") {
				if (chosen !== undefined && !isLast) playSfx("next");
				next();
				return;
			}
			if (event.key === "ArrowLeft") {
				if (index > 0) playSfx("back");
				back();
				return;
			}
			const key = event.key.toUpperCase();
			const pos = /^[1-4]$/.test(key) ? Number(key) - 1 : OPTION_LETTERS.indexOf(key);
			const option = pos >= 0 ? question.dap_an[pos] : undefined;
			if (option) {
				playSfx("select");
				choose(option.id_dap_an);
			}
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	});

	if (decoding) {
		return (
			<div className={classes.screen} aria-live="polite">
				<div className={classes.decodeCard}>
					<DnaHelix className={classes.decodeHelix} axis="x" rungs={13} spin="loop" />
					<Text className={classes.decodeBadge}>{t("decodingBadge")}</Text>
					<Title order={2} className={classes.decodeTitle}>
						{t("decodingTitle")}
					</Title>
					<Text className={classes.decodeHint}>
						{submitMutation.isPaused ? t("offlineHint") : t("decodingHint")}
					</Text>
					<div className={classes.decodeBar} aria-hidden="true">
						<span className={classes.decodeBarFill} />
					</div>
				</div>
			</div>
		);
	}

	const errorCode = submitMutation.isError ? getSubmitErrorCode(submitMutation.error) : null;

	return (
		<div className={classes.screen}>
			<div className={classes.progress}>
				<div className={classes.progressHead}>
					<p className={classes.counter} aria-live="polite">
						<span className={classes.counterLabel}>{t("questionLabel")}</span>
						<span key={index} className={classes.counterCurrent}>
							{String(index + 1).padStart(2, "0")}
						</span>
						<span className={classes.counterTotal}>/{questions.length}</span>
					</p>
					<Text className={classes.answered}>
						{t("answered", { count: answeredCount, total: questions.length })}
					</Text>
				</div>
				<div
					className={classes.segments}
					style={{ "--question-count": questions.length } as CSSProperties}
					role="progressbar"
					aria-valuemin={0}
					aria-valuemax={questions.length}
					aria-valuenow={answeredCount}
					aria-label={t("counter", { current: index + 1, total: questions.length })}
				>
					<DnaHelix
						className={classes.strand}
						axis="x"
						rungs={questions.length}
						filled={answeredCount}
					/>
					{questions.map((q, i) => (
						<button
							key={q.id_cau_hoi}
							type="button"
							className={classes.segment}
							data-current={i === index || undefined}
							disabled={i > reachable}
							aria-label={t("goTo", { number: i + 1 })}
							aria-current={i === index ? "step" : undefined}
							onClick={() => jumpTo(i)}
						/>
					))}
				</div>
			</div>

			<div key={question.id_cau_hoi} className={classes.stage} data-direction={direction}>
				<Title order={2} className={classes.question}>
					{question.noi_dung}
				</Title>

				<div className={classes.options} role="radiogroup" aria-label={question.noi_dung}>
					{question.dap_an.map((option, i) => {
						const isSelected = chosen === option.id_dap_an;
						return (
							<UnstyledButton
								key={option.id_dap_an}
								role="radio"
								aria-checked={isSelected}
								data-selected={isSelected || undefined}
								data-sfx="select"
								className={classes.option}
								style={{ "--option-index": i } as CSSProperties}
								onClick={() => choose(option.id_dap_an)}
							>
								<span className={classes.letter}>
									{isSelected ? <IconCheck size={16} stroke={2.8} /> : OPTION_LETTERS[i]}
								</span>
								<span className={classes.optionText}>{option.noi_dung}</span>
							</UnstyledButton>
						);
					})}
				</div>
			</div>

			<div className={classes.dock}>
				{submitMutation.isError && (
					<div className={classes.errorBanner} role="alert">
						<Text className={classes.errorText}>
							{t(SUBMIT_ERROR_KEYS[errorCode ?? ""] ?? "submitError")}
						</Text>
						{errorCode === "retake_disabled" && (
							<Button size="xs" variant="light" onClick={() => router.push(ROUTES.RESULT)}>
								{t("viewExistingResult")}
							</Button>
						)}
						{errorCode === "unauthorized" && (
							<Button size="xs" variant="light" onClick={() => router.push(ROUTES.HOME)}>
								{t("signInAgain")}
							</Button>
						)}
						{errorCode === "invalid_submission" && (
							<Button size="xs" variant="light" loading={reloading} onClick={onReload}>
								{t("reloadQuiz")}
							</Button>
						)}
					</div>
				)}

				<div className={classes.actions}>
					{index > 0 && (
						<Button
							className={classes.back}
							variant="default"
							aria-label={t("back")}
							data-sfx="back"
							leftSection={<IconArrowLeft size={18} stroke={2.2} />}
							onClick={back}
						>
							{t("back")}
						</Button>
					)}
					<Button
						className={classes.next}
						data-finish={isLast && chosen !== undefined ? true : undefined}
						disabled={chosen === undefined}
						data-sfx={isLast ? undefined : "next"}
						rightSection={
							isLast ? (
								<IconSparkles size={19} stroke={2.2} />
							) : (
								<IconArrowRight size={18} stroke={2.2} />
							)
						}
						onClick={next}
					>
						{isLast ? t("finish") : t("next")}
					</Button>
				</div>
			</div>
		</div>
	);
}
