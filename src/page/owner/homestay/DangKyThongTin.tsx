import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Divider,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  Switch,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import {
  House,
  ImagePlus,
  Upload,
  Trash2,
  Star,
  MapPin,
  Sparkles,
  ConciergeBell,
  Check,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { dangKyHomeStay, getAllTheLoaiHomeStay } from "../../../services/homestayService";
import type { PhuongXa, TinhThanh } from "../../../types/diaChi";
import {
  layDanhSachPhuongXa,
  layDanhSachTinhThanh,
} from "../../../services/diaChiService";
import type { HomeStayRequest, TheLoaiHomeStayResponse } from "../../../types/homestay";
import { useUploadAnh } from "../../../hooks/useUploadAnh";
import { toast } from "../../../utils/toast";
import { useTienIch } from "../../../context/TienIchContext";
import { useDichVu } from "../../../context/DichVuContext";
import HeaderDangKy from "./section/HeaderDangKy";
import SectionHinhAnh from "./section/SectionHinhAnh";
import SectionThongTin from "./section/SectionThongTin";
import SectionTienIchDichVu from "./section/SectionTienIchDichVu";


const sectionSx = {
  border: "1px solid #e7ece9",
  borderRadius: "16px",
  overflow: "hidden",
  boxShadow: "0 5px 20px rgba(15, 23, 42, 0.035)",
  backgroundColor: "#fff",
};

function SectionHeading({
  number,
  icon,
  title,
  description,
  trailing,
}: {
  number: string;
  icon: ReactNode;
  title: string;
  description: string;
  trailing?: React.ReactNode;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        px: { xs: 2, md: 2.5 },
        py: 1.8,
        borderBottom: "1px solid #edf1ee",
        background: "linear-gradient(110deg, #fbfdfc 0%, #f5faf7 100%)",
      }}
    >
      <Stack
        direction="row"
        spacing={1.5}
        sx={{ alignItems: "center", minWidth: 0 }}
      >
        <Box
          sx={{
            width: 42,
            height: 42,
            flexShrink: 0,
            display: "grid",
            placeItems: "center",
            borderRadius: "12px",
            bgcolor: "#e5f5ed",
            color: "#087653",
          }}
        >
          {icon}
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{ fontSize: 15, fontWeight: 750, color: "#172b24" }}>
            <Box component="span" sx={{ color: "#07845f", mr: 0.7 }}>
              {number}.
            </Box>
            {title}
          </Typography>
          <Typography sx={{ mt: 0.25, fontSize: 12, color: "#718078" }}>
            {description}
          </Typography>
        </Box>
      </Stack>
      {trailing}
    </Box>
  );
}

export default function DangKyThongTin() {
  const [form, setForm] = useState<HomeStayRequest>({
    tenHomeStay: "",
    moTa: "",
    theLoaiHomeStay: "",
    soDienThoai: "",
    email: "",
    tinhThanh: "",
    phuongXa: "",
    diaChi: "",
  });

  const {
    anhList,
    anhBia,
    handleChonAnh,
    xoaAnh,
    xoaTatCaAnh,
    chonAnhBia,
  } = useUploadAnh({
    nhieuAnh: true,
    maxFiles: 20,
    maxSize: 10 * 1024 * 1024,
    dinhDang: ["image/jpeg", "image/png", "image/webp"],
  });

  const {
    danhSachTienIch,
    danhSachTienIchHS,
    dangTaiTienIch,
    toggleTienIch,
    resetTienIch,
  } = useTienIch();

  const {
    danhSachDichVu,
    danhSachDichVuHS,
    dangTaiDichVu,
    toggleDichVu,
    resetDichVu,
  } = useDichVu();

  const [dangLuu, setDangLuu] = useState(false);
  const [danhSachTinhThanh, setDanhSachTinhThanh] = useState<TinhThanh[]>([]);
  const [danhSachPhuongXa, setDanhSachPhuongXa] = useState<PhuongXa[]>([]);

  const [danhSachTheLoai, setDanhSachTheLoai] = useState<TheLoaiHomeStayResponse[]>([]);
  const [dangTaiTheLoai, setDangTaiTheLoai] = useState(false);

  useEffect(() => {
    const taiTinhThanh = async () => {
      try {
        const data = await layDanhSachTinhThanh();
        setDanhSachTinhThanh(data);
      } catch (error) {
        console.error("Lỗi lấy danh sách tỉnh/thành:", error);
      }
    };
    taiTinhThanh();
  }, []);

  useEffect(() => {
    const taiPhuongXa = async () => {
      const tinhDuocChon = danhSachTinhThanh.find(
        (tinh) => tinh.name === form.tinhThanh
      );
      if (!tinhDuocChon) {
        setDanhSachPhuongXa([]);
        return;
      }
      try {
        const data = await layDanhSachPhuongXa(Number(tinhDuocChon.code));
        setDanhSachPhuongXa(data);
      } catch (error) {
        console.error("Lỗi lấy danh sách phường/xã:", error);
        setDanhSachPhuongXa([]);
      }
    };
    taiPhuongXa();
  }, [form.tinhThanh, danhSachTinhThanh]);

  useEffect(() => {
    const layDanhSachTheLoai = async () => {
      try {
        setDangTaiTheLoai(true);

        const data = await getAllTheLoaiHomeStay();

        setDanhSachTheLoai(data);
      } catch (error) {
        console.error("Lỗi lấy danh sách thể loại HomeStay:", error);
        toast.error("Không thể tải danh sách thể loại HomeStay!");
      } finally {
        setDangTaiTheLoai(false);
      }
    };

    layDanhSachTheLoai();
  }, []);
  const xuLyThayDoi = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const chonTinhThanh = (value: string) => {
    setForm((prev) => ({
      ...prev,
      tinhThanh: value,
      phuongXa: "",
    }));
  };

  const xuLyGuiForm = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (dangLuu) return;


    if (anhList.length < 5) {
      toast.warning("Vui lòng tải lên ít nhất 5 ảnh HomeStay!");
      return;
    }

    // Kiểm tra ảnh bìa
    if (!anhBia) {
      toast.warning("Vui lòng chọn ảnh bìa HomeStay!");
      return;
    }

    setDangLuu(true);

    try {
      const data = new FormData();

      // 1. Thông tin HomeStay
      Object.entries(form).forEach(([key, value]) => {
        data.append(key, String(value ?? ""));
      });


      anhList.forEach((anh) => {
        data.append("files", anh.file);
      });

      // 3. Vị trí ảnh bìa
      const viTriAnhBia = anhList.findIndex(
        (anh) => anh.id === anhBia
      );

      if (viTriAnhBia === -1) {
        toast.warning("Ảnh bìa không hợp lệ. Vui lòng chọn lại!");
        return;
      }

      data.append("anhBiaIndex", String(viTriAnhBia));

      danhSachTienIchHS.forEach((id) => {
        data.append("danhSachTienIchHS", String(id));
      });


      danhSachDichVuHS.forEach((id) => {
        data.append("danhSachDichVuHS", String(id));
      });

      await dangKyHomeStay(data);

      toast.success("Đăng ký HomeStay thành công!");

      // 7. Reset form
      setForm({
        tenHomeStay: "",
        moTa: "",
        phuongXa: "",
        tinhThanh: "",
        diaChi: "",
        soDienThoai: "",
        email: "",
        theLoaiHomeStay: "",
      });

      xoaTatCaAnh();
      resetTienIch();
      resetDichVu();

    } catch (error: any) {
      const message =
        typeof error.response?.data === "string"
          ? error.response.data
          : error.response?.data?.message ??
          "Không thể kết nối đến máy chủ. Vui lòng thử lại.";

      toast.error(message);

    } finally {
      setDangLuu(false);
    }
  };



  const hoanThanhThongTin =
    form.tenHomeStay.trim() !== "" &&
    form.moTa.trim() !== "" &&
    form.theLoaiHomeStay !== "" &&
    form.soDienThoai.trim() !== "" &&
    form.email.trim() !== "" &&
    form.tinhThanh !== "" &&
    form.phuongXa !== "" &&
    form.diaChi.trim() !== "";


  const hoanThanhHinhAnh =
    anhList.length >= 5 &&
    !!anhBia &&
    anhList.some((anh) => anh.id === anhBia);


  const hoanThanhTienIch =
    danhSachTienIchHS.length > 0 ||
    danhSachDichVuHS.length > 0;


  const soBuocHoanThanh =
    Number(hoanThanhThongTin) +
    Number(hoanThanhHinhAnh) +
    Number(hoanThanhTienIch);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f8f6", pb: 12 }}>
      {/* Header gọn, có phân cấp rõ ràng */}
      <HeaderDangKy
        soBuocHoanThanh={soBuocHoanThanh}
        hoanThanhThongTin={hoanThanhThongTin}
        hoanThanhHinhAnh={hoanThanhHinhAnh}
        hoanThanhTienIch={hoanThanhTienIch}
      />

      <Container maxWidth="xl" sx={{ pt: 2.5, px: { xs: 1.5, sm: 2.5 } }}>
        <form onSubmit={xuLyGuiForm}>
          <Grid container spacing={2}>
            {/* Cột trái */}
            <Grid size={{ xs: 12, lg: 8 }}>
              <Stack spacing={2}>
                <SectionThongTin
                  form={form}
                  xuLyThayDoi={xuLyThayDoi}
                  chonTinhThanh={chonTinhThanh}
                  danhSachTinhThanh={danhSachTinhThanh}
                  danhSachPhuongXa={danhSachPhuongXa}
                  danhSachTheLoai={danhSachTheLoai}
                  dangTaiTheLoai={dangTaiTheLoai}
                />
                <SectionHinhAnh
                  anhList={anhList}
                  anhBia={anhBia}
                  handleChonAnh={handleChonAnh}
                  xoaAnh={xoaAnh}
                  xoaTatCaAnh={xoaTatCaAnh}
                  chonAnhBia={chonAnhBia}
                />
              </Stack>
            </Grid>

            {/* Cột phải */}
            <Grid size={{ xs: 12, lg: 4 }}>
              <Box sx={{ position: { lg: "sticky" }, top: { lg: 16 } }}>
                <SectionTienIchDichVu
                  danhSachTienIch={danhSachTienIch}
                  danhSachTienIchHS={danhSachTienIchHS}
                  dangTaiTienIch={dangTaiTienIch}
                  toggleTienIch={toggleTienIch}
                  danhSachDichVu={danhSachDichVu}
                  danhSachDichVuHS={danhSachDichVuHS}
                  dangTaiDichVu={dangTaiDichVu}
                  toggleDichVu={toggleDichVu}
                />
              </Box>
            </Grid>
          </Grid>

          {/* Thanh hành động cố định phía dưới */}
          <Paper
            elevation={0}
            sx={{
              position: "fixed",
              zIndex: 10,
              bottom: 0,
              left: 0,
              right: 0,
              borderTop: "1px solid #e4ebe6",
              bgcolor: "rgba(255,255,255,0.96)",
              backdropFilter: "blur(12px)",
              px: 2,
              py: 1.3,
            }}
          >
            <Container maxWidth="xl" sx={{ px: { xs: 0, sm: 1 } }}>
              <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", gap: 2 }}>
                <Box sx={{ display: { xs: "none", sm: "block" } }}>
                  <Typography sx={{ fontSize: 12, fontWeight: 750, color: "#263b32" }}>Hoàn tất đăng ký HomeStay</Typography>
                  <Typography sx={{ fontSize: 10.5, color: "#829087", mt: 0.2 }}>
                    {anhList.length}/5 ảnh tối thiểu · {danhSachTienIchHS.length} tiện ích đã chọn
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1} sx={{ ml: "auto" }}>
                  <Button
                    type="button"
                    variant="outlined"
                    startIcon={<ArrowLeft size={16} />}
                    onClick={() => window.history.back()}
                    sx={{ borderRadius: "9px", px: 2, py: 0.9, textTransform: "none", fontWeight: 700, fontSize: 12, color: "#52645a", borderColor: "#d5dfd8" }}
                  >
                    Quay lại
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={dangLuu}
                    disableElevation
                    endIcon={!dangLuu && <ArrowRight size={16} />}
                    sx={{ borderRadius: "9px", px: 2.3, py: 0.9, textTransform: "none", fontWeight: 750, fontSize: 12, bgcolor: "#087653", "&:hover": { bgcolor: "#066346" } }}
                  >
                    {dangLuu ? "Đang đăng ký..." : "Đăng ký HomeStay"}
                  </Button>
                </Stack>
              </Stack>
            </Container>
          </Paper>
        </form>
      </Container>
    </Box>
  );
}
