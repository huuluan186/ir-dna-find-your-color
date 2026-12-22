"use client";

import { useTranslations } from "next-intl";
import { DnaHelix } from "../DnaHelix";
import classes from "./StudentLoading.module.css";

// Màn chờ của trang sinh viên trong lúc tải bộ câu hỏi hoặc kết quả
export function StudentLoading() {
	const t = useTranslations("student");

	return (
		<div className={classes.loading} role="status">
			<DnaHelix className={classes.helix} rungs={8} spin="loop" />
			<span>{t("loading")}</span>
		</div>
	);
}
