import type { CSSProperties } from "react";
import { DNA_COLORS } from "@/constants/app";
import classes from "./DnaHelix.module.css";

type DnaHelixProps = {
	colors?: readonly string[];
	rungs?: number;
	axis?: "x" | "y";
	// once: xoay vài vòng khi hiện ra rồi đứng yên. loop: xoay liên tục, chỉ dùng ở màn chờ
	spin?: "once" | "loop";
	// Số bậc đã có màu, phần còn lại để xám. Có giá trị này thì chuỗi chỉ xoay nhẹ mỗi khi thêm bậc
	filled?: number;
	className?: string;
};

// Chuỗi DNA xoắn kép trang trí, vẽ bằng CSS. Kích thước theo khung chứa, độ rộng xoắn chỉnh qua --helix-amp.
export function DnaHelix({
	colors = DNA_COLORS,
	rungs = 16,
	axis = "y",
	spin = "once",
	filled,
	className,
}: DnaHelixProps) {
	return (
		<div
			className={`${classes.helix} ${className ?? ""}`}
			data-axis={axis}
			data-spin={filled === undefined ? spin : undefined}
			style={
				filled === undefined
					? undefined
					: ({ "--helix-turn": `${filled * 30}deg` } as CSSProperties)
			}
			aria-hidden="true"
		>
			{Array.from({ length: rungs }, (_, i) => (
				<span
					key={i}
					className={classes.rung}
					data-empty={(filled !== undefined && i >= filled) || undefined}
					style={
						{
							"--i": i,
							"--from": colors[i % colors.length],
							"--to": colors[(i + Math.ceil(colors.length / 2)) % colors.length],
						} as CSSProperties
					}
				>
					<span className={classes.bond} />
					<span className={classes.base} />
					<span className={classes.base} />
				</span>
			))}
		</div>
	);
}
