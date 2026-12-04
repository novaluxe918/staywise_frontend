
import React, { useState } from "react";
import {
    Box,
    Button,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

import { CirclePlus } from "lucide-react";
import { Tags } from "lucide-react";

import { useHomeStay } from "../../../context/HomeStayContext";
import ModalThemKhuyenMai from "./ModalThemKhuyenMai";

export default function QuanLyKhuyenMai() {
    const {
        homeStayDangChon,
        danhSachHomeStay,
        dangTaiHomeStay,
    } = useHomeStay();

    const [open, setOpen] = useState(false);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    return (
        <Box sx={{ p: 3, bgcolor: "#F8FAFC", minHeight: "100vh" }}>

            {/* HEADER */}
            <Stack
                direction="row"
                sx={{
                    mb: 3,
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Tags size={28} color="#15803D" />

                    <Box>
                        <Typography
                            variant="h5"
                            sx={{ fontWeight: 700, color: "#0f172a" }}
                        >
                            Quản lý khuyến mãi
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ fontSize: 14 }}
                        >
                            Tạo và quản lý các chương trình giảm giá phòng
                        </Typography>
                    </Box>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<CirclePlus size={20} />}
                    onClick={handleClickOpen}
                    disabled={
                        dangTaiHomeStay ||
                        typeof homeStayDangChon !== "number"
                    }
                    sx={{
                        textTransform: "none",
                        bgcolor: "#00695c",
                        fontWeight: 600,
                        borderRadius: "10px",
                        px: 2.5,
                        py: 1,
                        boxShadow: "0 4px 12px rgba(0, 105, 92, 0.25)",
                        "&:hover": {
                            bgcolor: "#004d40",
                        },
                    }}
                >
                    Thêm mới
                </Button>
            </Stack>


         
            {typeof homeStayDangChon === "number" && (
                <ModalThemKhuyenMai
                    open={open}
                    onClose={handleClose}
                    maHomeStay={homeStayDangChon}
                    onSuccess={() => {
                        setOpen(false);
                    }}
                />
            )}
        </Box>
    );
}
