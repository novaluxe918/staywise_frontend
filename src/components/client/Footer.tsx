import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Divider,
  Stack,
} from '@mui/material';
import {
  HomeWorkRounded,
  FacebookRounded,
  Instagram,
  PhoneInTalkRounded,
  EmailRounded,
} from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#ffffff',
        color: '#475569',
        borderTop: '1px solid #e2e8f0',
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={4} sx={{ justifyContent: 'space-between' }}>
          {/* Cột 1: Thương hiệu & Mô tả ngắn */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', columnGap: 1.2, mb: 1.5 }}>
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: 2,
                  bgcolor: '#10b981',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                }}
              >
                <HomeWorkRounded fontSize="small" />
              </Box>
              <Typography variant="h6" sx={{ color: '#0f172a', fontWeight: 800 }}>
                Stay<Box component="span" sx={{ color: '#10b981' }}>Wise</Box>
              </Typography>
            </Box>

            <Typography variant="body2" sx={{ color: '#64748b', lineHeight: 1.7, maxWidth: 320 }}>
              Nền tảng đặt phòng HomeStay trực tuyến nhanh chóng, minh bạch và nhiều ưu đãi mỗi ngày.
            </Typography>
          </Grid>

          {/* Cột 2: Khám phá nhanh */}
          <Grid size={{ xs: 6, sm: 4, md: 3 }}>
            <Typography variant="subtitle2" sx={{ color: '#0f172a', fontWeight: 700, mb: 1.5 }}>
              Khám phá
            </Typography>
            <Stack spacing={1.2}>
              {[
                { label: 'Danh sách HomeStay', href: '/kham-pha' },
                { label: 'Ưu đãi & Khuyến mãi', href: '/uu-dai' },
                { label: 'Đăng ký cho thuê nhà', href: '/owner/dang-ky-homestay' },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  underline="none"
                  sx={{
                    color: '#64748b',
                    fontSize: '0.875rem',
                    transition: 'color 0.2s',
                    '&:hover': { color: '#10b981' },
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Cột 3: Liên hệ & Mạng xã hội */}
          <Grid size={{ xs: 6, sm: 4, md: 3 }}>
            <Typography variant="subtitle2" sx={{ color: '#0f172a', fontWeight: 700, mb: 1.5 }}>
              Liên hệ
            </Typography>
            <Stack spacing={1.2}>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <PhoneInTalkRounded sx={{ color: '#10b981', fontSize: 18 }} />
                <Typography variant="body2" color="#64748b">
                  1900 6868
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <EmailRounded sx={{ color: '#10b981', fontSize: 18 }} />
                <Typography variant="body2" color="#64748b">
                  support@staywise.vn
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1} sx={{ pt: 0.5 }}>
                <IconButton
                  size="small"
                  aria-label="Facebook"
                  sx={{ color: '#64748b', '&:hover': { color: '#10b981', bgcolor: '#f1f5f9' } }}
                >
                  <FacebookRounded fontSize="small" />
                </IconButton>
                <IconButton
                  size="small"
                  aria-label="Instagram"
                  sx={{ color: '#64748b', '&:hover': { color: '#10b981', bgcolor: '#f1f5f9' } }}
                >
                  <Instagram fontSize="small" />
                </IconButton>
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: '#f1f5f9', my: 3.5 }} />

        {/* Dòng bản quyền gọn nhẹ */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{ justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Typography variant="caption" sx={{ color: '#94a3b8' }}>
            © {new Date().getFullYear()} StayWise. All rights reserved.
          </Typography>

          <Stack direction="row" spacing={2.5}>
            <Link href="#" underline="hover" sx={{ color: '#94a3b8', fontSize: '0.75rem' }}>
              Điều khoản sử dụng
            </Link>
            <Link href="#" underline="hover" sx={{ color: '#94a3b8', fontSize: '0.75rem' }}>
              Chính sách bảo mật
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;