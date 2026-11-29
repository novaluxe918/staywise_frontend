import React, { useRef } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  UserRound,
  Smartphone,
  Mail,
  UploadCloud,
  ShieldCheck,
  FileCheck2,
  Info,
  CheckCircle2,
  Clock,
  Save,
  ImagePlus,
  RefreshCw,
} from "lucide-react";

interface ProfileFormData {
  hoTen: string;
  soDienThoai: string;
  email: string;
}

interface UploadImageProps {
  title: string;
  subtitle?: string;
  imageUrl: string | null;
  previewUrl: string | null;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const CARD_SX = {
  borderRadius: "24px",
  bgcolor: "rgba(255, 255, 255, 0.92)",
  backdropFilter: "blur(16px)",
  border: "1px solid rgba(226, 232, 240, 0.9)",
  boxShadow: "0 12px 32px -8px rgba(15, 23, 42, 0.05)",
  overflow: "hidden",
};

const FIELD_SX = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "14px",
    bgcolor: "#f8fafc",
    fontSize: 14,
    transition: "all 0.2s ease",
    "& fieldset": {
      borderColor: "#e2e8f0",
    },
    "&:hover": {
      bgcolor: "#ffffff",
      "& fieldset": { borderColor: "#94a3b8" },
    },
    "&.Mui-focused": {
      bgcolor: "#ffffff",
      boxShadow: "0 6px 20px -4px rgba(16, 185, 129, 0.14)",
      "& fieldset": {
        borderColor: "#10b981",
        borderWidth: "1.5px",
      },
    },
  },
  "& .MuiInputLabel-root": {
    fontSize: 14,
    fontWeight: 500,
    "&.Mui-focused": {
      color: "#059669",
      fontWeight: 600,
    },
  },
};

const UploadImage = ({
  title,
  subtitle = "Định dạng PNG, JPG (tối đa 5MB)",
  imageUrl,
  previewUrl,
  onChange,
}: UploadImageProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const currentSrc = previewUrl || imageUrl;

  return (
    <Box
      onClick={() => inputRef.current?.click()}
      sx={{
        group: "true",
        position: "relative",
        p: 2,
        borderRadius: "18px",
        border: "1.5px dashed",
        borderColor: currentSrc ? "#a7f3d0" : "#cbd5e1",
        bgcolor: currentSrc ? "rgba(236, 253, 245, 0.25)" : "#f8fafc",
        cursor: "pointer",
        transition: "all 0.25s ease",
        "&:hover": {
          borderColor: "#10b981",
          bgcolor: "rgba(236, 253, 245, 0.45)",
          transform: "translateY(-2px)",
          boxShadow: "0 10px 24px -6px rgba(16, 185, 129, 0.12)",
        },
      }}
    >
      <Box
        sx={{
          mb: 1.5,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography sx={{ fontSize: 13.5, fontWeight: 700, color: "#0f172a" }}>
          {title}
        </Typography>
        {currentSrc && (
          <Chip
            size="small"
            label={previewUrl ? "Ảnh mới chọn" : "Đã tải lên"}
            sx={{
              height: 22,
              fontSize: 11,
              fontWeight: 600,
              bgcolor: previewUrl ? "#fef3c7" : "#dcfce7",
              color: previewUrl ? "#b45309" : "#15803d",
            }}
          />
        )}
      </Box>

      {currentSrc ? (
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: { xs: 180, sm: 200 },
            borderRadius: "14px",
            overflow: "hidden",
            bgcolor: "#ffffff",
            border: "1px solid #e2e8f0",
            "&:hover .upload-overlay": {
              opacity: 1,
            },
          }}
        >
          <Box
            component="img"
            src={currentSrc}
            alt={title}
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              p: 1,
            }}
          />

          {/* Lớp phủ khi rê chuột để đổi ảnh */}
          <Box
            className="upload-overlay"
            sx={{
              position: "absolute",
              inset: 0,
              bgcolor: "rgba(15, 23, 42, 0.55)",
              backdropFilter: "blur(4px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              color: "#ffffff",
              opacity: 0,
              transition: "opacity 0.2s ease",
            }}
          >
            <Box
              sx={{
                p: 1.2,
                borderRadius: "12px",
                bgcolor: "rgba(255, 255, 255, 0.2)",
              }}
            >
              <RefreshCw size={20} />
            </Box>
            <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
              Nhấn để thay đổi ảnh
            </Typography>
          </Box>
        </Box>
      ) : (
        <Box
          sx={{
            width: "100%",
            height: { xs: 180, sm: 200 },
            borderRadius: "14px",
            bgcolor: "#ffffff",
            border: "1px solid #f1f5f9",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            px: 2,
          }}
        >
          <Box
            sx={{
              width: 46,
              height: 46,
              borderRadius: "14px",
              bgcolor: "#ecfdf5",
              color: "#10b981",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 1.5,
            }}
          >
            <ImagePlus size={22} strokeWidth={2} />
          </Box>
          <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: "#1e293b" }}>
            Nhấn để tải ảnh lên
          </Typography>
          <Typography sx={{ fontSize: 12, color: "#94a3b8", mt: 0.4 }}>
            {subtitle}
          </Typography>
        </Box>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        hidden
        onChange={onChange}
      />
    </Box>
  );
};

const SectionHeader = ({
  step,
  title,
  subtitle,
  badge,
}: {
  step: string;
  title: string;
  subtitle: string;
  badge?: React.ReactNode;
}) => (
  <Stack
    direction={{ xs: "column", sm: "row" }}
    spacing={1.5}
    sx={{
      justifyContent: "space-between",
      alignItems: { xs: "flex-start", sm: "center" },
      mb: 3,
    }}
  >
    <Stack
      direction="row"
      spacing={1.75}
      sx={{ alignItems: "center" }}
    >
      <Box
        sx={{
          width: 38,
          height: 38,
          borderRadius: "12px",
          background: "linear-gradient(135deg, #10b981 0%, #0d9488 100%)",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 800,
          fontSize: 14,
          flexShrink: 0,
          boxShadow: "0 4px 12px rgba(16, 185, 129, 0.25)",
        }}
      >
        {step}
      </Box>
      <Box>
        <Typography
          sx={{ fontSize: 16.5, fontWeight: 700, color: "#0f172a", lineHeight: 1.3 }}
        >
          {title}
        </Typography>
        <Typography sx={{ fontSize: 13, color: "#64748b", mt: 0.3 }}>
          {subtitle}
        </Typography>
      </Box>
    </Stack>
    {badge}
  </Stack>
);

export const ProfileFormSection = ({
  formData,
  anhCCCDMatTruoc,
  anhCCCDMatSau,
  anhGiayPhepKinhDoanh,
  previewCCCDMatTruoc,
  previewCCCDMatSau,
  previewGiayPhep,
  trangThaiXacMinh,
  onChange,
  onCCCDMatTruocChange,
  onCCCDMatSauChange,
  onGiayPhepChange,
  onSave,
}: {
  formData: ProfileFormData;
  anhDaiDien: string | null;
  anhCCCDMatTruoc: string | null;
  anhCCCDMatSau: string | null;
  anhGiayPhepKinhDoanh: string | null;
  trangThaiXacMinh: string;
  previewAnhDaiDien: string | null;
  previewCCCDMatTruoc: string | null;
  previewCCCDMatSau: string | null;
  previewGiayPhep: string | null;
  onChange: (field: keyof ProfileFormData, value: string) => void;
  onAvatarChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCCCDMatTruocChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCCCDMatSauChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onGiayPhepChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSave: () => void;
}) => {
  const renderStatusBadge = () => {
    if (trangThaiXacMinh === "DA_XAC_MINH") {
      return (
        <Chip
          icon={<CheckCircle2 size={14} />}
          label="Đã xác minh"
          size="small"
          sx={{
            fontWeight: 700,
            fontSize: 12,
            bgcolor: "#dcfce7",
            color: "#15803d",
            "& .MuiChip-icon": { color: "#15803d" },
          }}
        />
      );
    }
    if (trangThaiXacMinh === "CHO_XAC_MINH") {
      return (
        <Chip
          icon={<Clock size={14} />}
          label="Đang chờ duyệt"
          size="small"
          sx={{
            fontWeight: 700,
            fontSize: 12,
            bgcolor: "#fef3c7",
            color: "#b45309",
            "& .MuiChip-icon": { color: "#b45309" },
          }}
        />
      );
    }
    return (
      <Chip
        label="Chưa xác minh"
        size="small"
        sx={{
          fontWeight: 600,
          fontSize: 12,
          bgcolor: "#f1f5f9",
          color: "#475569",
        }}
      />
    );
  };

  return (
    <Stack spacing={3}>
      {/* 01. Thông tin cá nhân */}
      <Card elevation={0} sx={CARD_SX}>
        <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          <SectionHeader
            step="01"
            title="Thông tin cá nhân & Liên hệ"
            subtitle="Thông tin người đại diện pháp luật và kênh liên hệ chính thức."
          />

          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                label="Họ và tên người đại diện"
                value={formData.hoTen}
                onChange={(e) => onChange("hoTen", e.target.value)}
                sx={FIELD_SX}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <UserRound size={18} color="#64748b" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Số điện thoại liên hệ"
                value={formData.soDienThoai}
                onChange={(e) => onChange("soDienThoai", e.target.value)}
                sx={FIELD_SX}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Smartphone size={18} color="#64748b" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Địa chỉ Email"
                value={formData.email}
                disabled
                sx={FIELD_SX}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Mail size={18} color="#94a3b8" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* 02. Căn cước công dân */}
      <Card elevation={0} sx={CARD_SX}>
        <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          <SectionHeader
            step="02"
            title="Căn cước công dân (CCCD)"
            subtitle="Tải ảnh chụp rõ nét, không mất góc hai mặt giấy tờ tùy thân."
            badge={renderStatusBadge()}
          />

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              p: 2,
              mb: 3,
              borderRadius: "14px",
              bgcolor: "#ecfdf5",
              border: "1px solid #a7f3d0",
              color: "#065f46",
            }}
          >
            <ShieldCheck size={20} color="#059669" style={{ flexShrink: 0 }} />
            <Typography sx={{ fontSize: 13, lineHeight: 1.5 }}>
              Dữ liệu giấy tờ định danh được mã hóa và chỉ phục vụ mục đích xác thực
              quyền sở hữu cơ sở lưu trú trên hệ thống.
            </Typography>
          </Box>

          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, md: 6 }}>
              <UploadImage
                title="Mặt trước CCCD"
                subtitle="Chụp rõ ảnh chân dung và số định danh"
                imageUrl={anhCCCDMatTruoc}
                previewUrl={previewCCCDMatTruoc}
                onChange={onCCCDMatTruocChange}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <UploadImage
                title="Mặt sau CCCD"
                subtitle="Chụp rõ đặc điểm nhận dạng và mã QR"
                imageUrl={anhCCCDMatSau}
                previewUrl={previewCCCDMatSau}
                onChange={onCCCDMatSauChange}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* 03. Hồ sơ pháp lý */}
      <Card elevation={0} sx={CARD_SX}>
        <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          <SectionHeader
            step="03"
            title="Giấy phép kinh doanh"
            subtitle="Tài liệu chứng nhận đăng ký hộ kinh doanh hoặc doanh nghiệp lưu trú."
            badge={renderStatusBadge()}
          />

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              p: 2,
              mb: 3,
              borderRadius: "14px",
              bgcolor: "#fffbeb",
              border: "1px solid #fde68a",
              color: "#92400e",
            }}
          >
            <Info size={20} color="#d97706" style={{ flexShrink: 0 }} />
            <Typography sx={{ fontSize: 13, lineHeight: 1.5 }}>
              Vui lòng đảm bảo giấy phép còn hiệu lực và tên người đại diện trùng khớp
              với thông tin CCCD ở mục trên.
            </Typography>
          </Box>

          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, md: 7 }}>
              <UploadImage
                title="Bản chụp Giấy phép đăng ký kinh doanh"
                subtitle="Hỗ trợ ảnh chụp bản gốc hoặc bản sao công chứng"
                imageUrl={anhGiayPhepKinhDoanh}
                previewUrl={previewGiayPhep}
                onChange={onGiayPhepChange}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Thanh hành động lưu hồ sơ */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
          p: 2.5,
          borderRadius: "20px",
          bgcolor: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(226, 232, 240, 0.9)",
          boxShadow: "0 10px 28px -6px rgba(15, 23, 42, 0.06)",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <FileCheck2 size={18} color="#10b981" />
          <Typography sx={{ fontSize: 13, color: "#475569" }}>
            Kiểm tra kỹ thông tin trước khi gửi yêu cầu cập nhật hồ sơ.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Save size={18} />}
          onClick={onSave}
          sx={{
            borderRadius: "14px",
            px: 3.5,
            py: 1.25,
            fontSize: 14,
            fontWeight: 700,
            textTransform: "none",
            background: "linear-gradient(135deg, #10b981 0%, #0d9488 100%)",
            boxShadow: "0 8px 20px -4px rgba(16, 185, 129, 0.35)",
            transition: "all 0.2s ease",
            "&:hover": {
              background: "linear-gradient(135deg, #059669 0%, #0f766e 100%)",
              boxShadow: "0 12px 24px -4px rgba(16, 185, 129, 0.45)",
              transform: "translateY(-1px)",
            },
          }}
        >
          Lưu cập nhật hồ sơ
        </Button>
      </Box>
    </Stack>
  );
};