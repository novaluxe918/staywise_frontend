
import {
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    Divider,
    Stack,
    Typography,
} from "@mui/material";

import {
    UserRound,
    LockKeyhole,
    Camera,
    Mail,
    ShieldCheck,
} from "lucide-react";

export type TabProfile = "THONG_TIN" | "DOI_MAT_KHAU";

interface Props {
    hoTen: string;
    email: string;
    anhDaiDien: string;
    tab: TabProfile;
    onChangeTab: (tab: TabProfile) => void;
    onChonAnh: (file?: File) => void;
}

const GREEN = "#07845f";

export default function SidebarProfile({
    hoTen,
    email,
    anhDaiDien,
    tab,
    onChangeTab,
    onChonAnh,
}: Props) {
    const nutMenu = (active: boolean) => ({
        width: "100%",
        justifyContent: "flex-start",
        gap: 1.5,
        py: 1.5,
        px: 2,
        borderRadius: "10px",
        color: active ? GREEN : "#475569",
        backgroundColor: active ? "#e6f5ef" : "transparent",
        fontWeight: active ? 700 : 500,
        textTransform: "none" as const,
        "&:hover": {
            backgroundColor: "#e6f5ef",
            color: GREEN,
        },
    });

    return (
        <Card
            elevation={0}
            sx={{
                borderRadius: 3,
                border: "1px solid #e5ece8",
                height: "100%",
            }}
        >
            <CardContent sx={{ p: 3 }}>
                {/* Avatar */}
                <Stack sx={{ alignItems: "center" }} spacing={1.5}>
                    <Box sx={{ position: "relative" }}>
                        <Avatar
                            src={anhDaiDien || undefined}
                            sx={{
                                width: 112,
                                height: 112,
                                bgcolor: "#d1fae5",
                                color: GREEN,
                                fontSize: 38,
                                fontWeight: 700,
                                border: "4px solid #e6f5ef",
                            }}
                        >
                            {hoTen.charAt(0)}
                        </Avatar>

                        <Button
                            component="label"
                            sx={{
                                position: "absolute",
                                bottom: 0,
                                right: 0,
                                minWidth: 36,
                                width: 36,
                                height: 36,
                                p: 0,
                                borderRadius: "50%",
                                bgcolor: GREEN,
                                color: "#fff",
                                border: "3px solid white",
                                "&:hover": {
                                    bgcolor: "#056b4c",
                                },
                            }}
                        >
                            <Camera size={17} />

                            <input
                                type="file"
                                hidden
                                accept="image/*"
                                onChange={(e) => {
                                    onChonAnh(e.target.files?.[0]);
                                    e.target.value = "";
                                }}
                            />
                        </Button>
                    </Box>

                    <Typography
                        sx={{
                            fontWeight: 700,
                            fontSize: 19,
                            textAlign: "center",
                            color: "#173b32",
                        }}
                    >
                        {hoTen || "Người dùng"}
                    </Typography>

                    <Stack
                        direction="row"
                        spacing={1}
                        sx={{ alignItems: "center" }}
                    >
                        <Mail size={16} color="#64748b" />

                        <Typography
                            color="text.secondary"
                            sx={{ fontSize: 13 }}
                        >
                            {email}
                        </Typography>
                    </Stack>
                </Stack>

                <Divider sx={{ my: 3 }} />

                <Typography
                    sx={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: "text.secondary",
                        mb: 1.5,
                        letterSpacing: 0.5,
                    }}
                >
                    QUẢN LÝ TÀI KHOẢN
                </Typography>

                {/* Menu */}
                <Stack spacing={1}>
                    <Button
                        startIcon={<UserRound size={19} />}
                        sx={nutMenu(tab === "THONG_TIN")}
                        onClick={() => onChangeTab("THONG_TIN")}
                    >
                        Thông tin cá nhân
                    </Button>

                    <Button
                        startIcon={<LockKeyhole size={19} />}
                        sx={nutMenu(tab === "DOI_MAT_KHAU")}
                        onClick={() => onChangeTab("DOI_MAT_KHAU")}
                    >
                        Đổi mật khẩu
                    </Button>
                </Stack>

                {/* Footer */}
                <Box
                    sx={{
                        mt: 5,
                        p: 2,
                        borderRadius: 2,
                        backgroundColor: "#eaf7f1",
                        textAlign: "center",
                    }}
                >
                    <ShieldCheck size={30} color={GREEN} />

                    <Typography
                        sx={{
                            fontWeight: 700,
                            color: "#176b4d",
                            mt: 1,
                        }}
                    >
                        StayWise
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: 12,
                            color: "text.secondary",
                            mt: 0.5,
                        }}
                    >
                        Đồng hành cùng bạn trên mọi hành trình.
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    );
}
