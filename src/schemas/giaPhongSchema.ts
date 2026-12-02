import { z } from "zod";
import type { GiaPhongTheoPhong } from "../types/giaPhong";

const formatDateTime = (iso: string) =>
    new Date(iso).toLocaleString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });

export const createGiaPhongSchema = (
    lichGiaHienCo: GiaPhongTheoPhong[] = [],
    currentId?: number
) =>
    z
        .object({
            maPhong: z
                .number({
                    error: "Vui lòng chọn phòng",
                })
                .positive("Vui lòng chọn phòng"),

            giaPhong: z
                .number({
                    error: "Vui lòng nhập giá phòng",
                })
                .positive("Giá phòng phải lớn hơn 0"),

            ngayBatDau: z
                .string()
                .min(1, "Vui lòng chọn ngày bắt đầu"),

            ngayKetThuc: z
                .string()
                .min(1, "Vui lòng chọn ngày kết thúc"),
        })
        .refine(
            (data) =>
                new Date(data.ngayKetThuc) > new Date(data.ngayBatDau),
            {
                message: "Ngày kết thúc phải sau ngày bắt đầu",
                path: ["ngayKetThuc"],
            }
        )
        .superRefine((data, ctx) => {
            if (!data.maPhong || !data.ngayBatDau || !data.ngayKetThuc) return;

            const newStart = new Date(data.ngayBatDau).getTime();
            const newEnd = new Date(data.ngayKetThuc).getTime();

            if (Number.isNaN(newStart) || Number.isNaN(newEnd) || newEnd <= newStart) {
                return;
            }

            const trungLich = lichGiaHienCo.find((item) => {
                // Nếu đang Cập nhật thì bỏ qua chính bản ghi đang sửa
                if (currentId !== undefined && item.id === currentId) return false;

                const existStart = new Date(item.ngayBatDau).getTime();
                const existEnd = new Date(item.ngayKetThuc).getTime();

                return newStart < existEnd && newEnd > existStart;
            });

            if (trungLich) {
                const msg = `Trùng lịch giá đã có (${formatDateTime(trungLich.ngayBatDau)} - ${formatDateTime(trungLich.ngayKetThuc)})`;

                ctx.addIssue({
                    code: "custom",
                    message: msg,
                    path: ["ngayBatDau"],
                });

                ctx.addIssue({
                    code: "custom",
                    message: msg,
                    path: ["ngayKetThuc"],
                });
            }
        });

export type GiaPhongFormData = z.infer<ReturnType<typeof createGiaPhongSchema>>;