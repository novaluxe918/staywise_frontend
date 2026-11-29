import { Box, Container, Typography } from "@mui/material";
import {
  House,
  Check,
  ShieldCheck,
  Image,
  Sparkles,
} from "lucide-react";

interface Props {
  soBuocHoanThanh: number;
  hoanThanhThongTin: boolean;
  hoanThanhHinhAnh: boolean;
  hoanThanhTienIch: boolean;
}

const cacBuoc = [
  { label: "Thông tin", icon: House },
  { label: "Hình ảnh", icon: Image },
  { label: "Tiện ích", icon: Sparkles },
];

export default function HeaderDangKy({
  soBuocHoanThanh,
  hoanThanhThongTin,
  hoanThanhHinhAnh,
  hoanThanhTienIch,
}: Props) {
  const trangThai = [
    hoanThanhThongTin,
    hoanThanhHinhAnh,
    hoanThanhTienIch,
  ];

  return (
    <Box
      sx={{
        bgcolor: "#fff",
        borderBottom: "1px solid #e5ebe7",
      }}
    >
      <Container maxWidth="xl" sx={{ py: 2.5 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: "14px",
                bgcolor: "#15803d",
                color: "#fff",
                display: "grid",
                placeItems: "center",
              }}
            >
              <House size={23} />
            </Box>

            <Box>
              <Typography
                sx={{
                  fontSize: { xs: 20, md: 24 },
                  fontWeight: 800,
                  color: "#18352a",
                }}
              >
                Đăng ký HomeStay
              </Typography>

              <Typography
                sx={{
                  fontSize: 13,
                  color: "#718078",
                  mt: 0.3,
                }}
              >
                Cung cấp thông tin để bắt đầu kinh doanh trên StayWise
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 1,
            }}
          >
            <ShieldCheck size={18} color="#15803d" />

            <Typography
              sx={{
                fontSize: 12.5,
                color: "#64756c",
              }}
            >
              Thông tin được bảo mật
            </Typography>
          </Box>
        </Box>

        {/* Tiến trình */}
        <Box
          sx={{
            mt: 3,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          {cacBuoc.map((buoc, index) => {
            const Icon = buoc.icon;
            const done = trangThai[index];

            return (
              <Box
                key={buoc.label}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  flex: 1,
                  gap: 1,
                  minWidth: 0,
                }}
              >
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    flexShrink: 0,
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    bgcolor: done ? "#15803d" : "#f1f5f3",
                    color: done ? "#fff" : "#64748b",
                    border: done
                      ? "none"
                      : "1px solid #e2e8f0",
                  }}
                >
                  {done ? (
                    <Check size={16} />
                  ) : (
                    <Icon size={16} />
                  )}
                </Box>

                <Typography
                  sx={{
                    fontSize: 12.5,
                    fontWeight: done ? 700 : 600,
                    color: done ? "#15803d" : "#64748b",
                    whiteSpace: "nowrap",
                  }}
                >
                  {buoc.label}
                </Typography>

                {index < 2 && (
                  <Box
                    sx={{
                      flex: 1,
                      height: 1,
                      bgcolor: "#e2e8f0",
                      minWidth: 10,
                    }}
                  />
                )}
              </Box>
            );
          })}

          <Typography
            sx={{
              fontSize: 12,
              color: "#64748b",
              whiteSpace: "nowrap",
            }}
          >
            {soBuocHoanThanh}/3
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}