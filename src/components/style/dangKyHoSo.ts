export const emeraldFieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#fff",
    fontSize: 14,

    "& fieldset": {
      borderColor: "#e2e8f0",
    },

    "&:hover fieldset": {
      borderColor: "#94a3b8",
    },

    "&.Mui-focused fieldset": {
      borderColor: "#15803d",
      borderWidth: 1.5,
    },
  },

  "& .MuiInputLabel-root": {
    fontSize: 13,
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: "#15803d",
  },
};

export const sectionSx = {
  border: "1px solid #e5ebe7",
  borderRadius: "18px",
  overflow: "hidden",
  boxShadow: "0 4px 24px rgba(15, 23, 42, 0.04)",
  backgroundColor: "#fff",
};

export const sectionContentSx = {
  p: { xs: 2, md: 3 },
};

export const sectionHeaderSx = {
  px: { xs: 2, md: 3 },
  py: 2,
  borderBottom: "1px solid #edf1ee",
  backgroundColor: "#fff",
};