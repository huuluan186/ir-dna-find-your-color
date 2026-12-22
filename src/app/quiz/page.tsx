import { Suspense } from "react";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { redirect } from "next/navigation";
import { StudentFrame, StudentLoading } from "@/components/shared";
import { QuizScreen } from "@/components/student";
import { QUERY_KEYS } from "@/constants/query-keys";
import { ROUTES } from "@/constants/routes";
import { findStudent } from "@/features/auth/server/queries";
import { getActiveQuiz, getRetakeAllowed, hasQuizResult } from "@/features/quiz/server/queries";
import { getQueryClient } from "@/lib/query-client";
import { getStudentSession } from "@/lib/session";

// cacheComponents: đọc cookie phải nằm trong <Suspense>, khung trang vẫn prerender được
export default function QuizPage() {
	return (
		<StudentFrame>
			<Suspense fallback={<StudentLoading />}>
				<QuizGate />
			</Suspense>
		</StudentFrame>
	);
}

// Chưa đăng nhập, hoặc tài khoản đã bị admin khoá/xoá sau khi đăng nhập, thì quay về màn chào
async function QuizGate() {
	const session = await getStudentSession();
	if (!session) redirect(ROUTES.HOME);

	const queryClient = getQueryClient();
	const [student, retakeAllowed] = await Promise.all([
		findStudent(session.mssv),
		getRetakeAllowed(),
		queryClient.prefetchQuery({
			queryKey: QUERY_KEYS.QUIZ.ALL,
			queryFn: () => getActiveQuiz(session.mssv),
		}),
	]);
	if (!student || student.bi_khoa) redirect(ROUTES.HOME);
	// Không cho làm lại: đưa thẳng tới kết quả cũ, không để làm hết bài rồi mới báo
	if (!retakeAllowed && (await hasQuizResult(student.mssv))) redirect(ROUTES.RESULT);

	return (
		<HydrationBoundary state={dehydrate(queryClient)}>
			<QuizScreen mssv={student.mssv} />
		</HydrationBoundary>
	);
}
