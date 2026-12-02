
import { useEffect, useState } from "react";

import {
    Box,
    Typography,
    CircularProgress,
} from "@mui/material";

import type { TabProfile } from "./SidebarProfile";
import SidebarProfile from "./SidebarProfile";
import FormThongTinCaNhan from "./FormThongTinCaNhan";
import FormDoiMatKhau from "./FormDoiMatKhau";
import { useAuth } from "../../../context/AuthContext";
import type { NguoiDungResponse } from "../../../types/nguoiDung";
import { capNhatThongTinNguoiDung, layThongTinNguoiDung } from "../../../services/nguoiDungService";
import { toast } from "../../../utils/toast";



export default function Profile() {
    const { capNhatNguoiDung } = useAuth();

    const [tab, setTab] = useState<TabProfile>("THONG_TIN");

    const [thongTin, setThongTin] =
        useState<NguoiDungResponse | null>(null);

    const [fileAnh, setFileAnh] = useState<File | null>(null);

    const [anhDaiDien, setAnhDaiDien] = useState("");

    const [dangTai, setDangTai] = useState(true);
    const [dangLuu, setDangLuu] = useState(false);

    const taiThongTinNguoiDung = async () => {
        try {
            setDangTai(true);

            const data = await layThongTinNguoiDung();

            setThongTin(data);
            setAnhDaiDien(data.anhDaiDien ?? "");
            setFileAnh(null);

        } catch (error) {
            console.error("Lỗi lấy thông tin người dùng:", error);
        } finally {
            setDangTai(false);
        }
    };

    useEffect(() => {
        taiThongTinNguoiDung();
    }, []);

    // Chọn ảnh đại diện
    const xuLyChonAnh = (file?: File) => {
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            return;
        }

        setFileAnh(file);

        const reader = new FileReader();

        reader.onload = () => {
            setAnhDaiDien(reader.result as string);
        };

        reader.readAsDataURL(file);
    };

    const xuLyDatLai = () => {
        if (!thongTin) return;

        setThongTin({ ...thongTin });
        setAnhDaiDien(thongTin.anhDaiDien ?? "");
        setFileAnh(null);
    };


const xuLyLuuThongTin = async () => {
    if (!thongTin) return;

    try {
        setDangLuu(true);

        await capNhatThongTinNguoiDung({
            hoTen: thongTin.hoTen,
            soDienThoai: thongTin.soDienThoai ?? "",
            anhDaiDien: fileAnh,
        });

        const dataMoi = await layThongTinNguoiDung();

        setThongTin(dataMoi);
        setAnhDaiDien(dataMoi.anhDaiDien ?? "");
        setFileAnh(null);

        capNhatNguoiDung({
            hoTen: dataMoi.hoTen,
            anhDaiDien: dataMoi.anhDaiDien ?? "",
        });

        toast.success("Cập nhật thông tin cá nhân thành công!");

    } catch (error) {
        console.error("Lỗi cập nhật:", error);
        toast.error("Cập nhật thông tin thất bại!");
    } finally {
        setDangLuu(false);
    }
};


    // Đổi mật khẩu
    const xuLyDoiMatKhau = (
        matKhauCu: string,
        matKhauMoi: string,
        xacNhanMatKhau: string
    ) => {
        console.log({
            matKhauCu,
            matKhauMoi,
            xacNhanMatKhau,
        });

    };

    if (dangTai) {
        return (
            <Box
                sx={{
                    minHeight: "60vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <CircularProgress sx={{ color: "#07845f" }} />
            </Box>
        );
    }

   
    if (!thongTin) {
        return (
            <Box sx={{ p: 4, textAlign: "center" }}>
                <Typography color="error">
                    Không thể tải thông tin người dùng.
                </Typography>
            </Box>
        );
    }

    return (
        <Box
            sx={{
                minHeight: "100vh",
                backgroundColor: "#f5f8f7",
                py: { xs: 3, md: 5 },
                px: { xs: 2, md: 4 },
            }}
        >
            <Box sx={{ maxWidth: 1200, mx: "auto" }}>

                {/* Tiêu đề */}
                <Box sx={{ mb: 3 }}>
                    <Typography
                        variant="h4"
                        color="#173b32"
                        sx={{
                            fontWeight: 800,
                            fontSize: {
                                xs: 25,
                                md: 30,
                            },
                        }}
                    >
                        Hồ sơ cá nhân
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ mt: 0.5 }}
                    >
                        Quản lý thông tin và bảo mật tài khoản của bạn.
                    </Typography>
                </Box>

                {/* Bố cục 2 cột */}
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            md: "280px minmax(0, 1fr)",
                        },
                        gap: 3,
                        alignItems: "start",
                    }}
                >
                    {/* Cột trái */}
                    <SidebarProfile
                        hoTen={thongTin.hoTen}
                        email={thongTin.email}
                        anhDaiDien={anhDaiDien}
                        tab={tab}
                        onChangeTab={setTab}
                        onChonAnh={xuLyChonAnh}
                    />

                    {/* Cột phải */}
                    <Box>
                        {tab === "THONG_TIN" ? (
                            <FormThongTinCaNhan
                                hoTen={thongTin?.hoTen ?? ""}
                                email={thongTin?.email ?? ""}
                                soDienThoai={thongTin?.soDienThoai ?? ""}
                                dangLuu={dangLuu}
                                onChangeHoTen={(value) =>
                                    setThongTin((prev) =>
                                        prev ? { ...prev, hoTen: value } : prev
                                    )
                                }
                                onChangeSoDienThoai={(value) =>
                                    setThongTin((prev) =>
                                        prev ? { ...prev, soDienThoai: value } : prev
                                    )
                                }
                                onDatLai={xuLyDatLai}
                                onLuu={xuLyLuuThongTin}
                            />
                        ) : (
                            <FormDoiMatKhau
                                onDoiMatKhau={xuLyDoiMatKhau}
                            />
                        )}
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
