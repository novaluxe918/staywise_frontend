export interface ChatAIRequest {
    prompt: string;
}

export interface ChatAIResponse {
    response: string;
}

export interface YeuCauTimKiemAI {
    tinhThanh: string | null;
    phuongXa: string | null;
    theLoaiHomeStay: string | null;
    loaiPhong: string | null;
    ngayNhanPhong: string | null;
    ngayTraPhong: string | null;
    nguoiLon: number | null;
    treEm: number | null;
    nganSach: number | null;
    loaiNganSach: string | null;
}

export interface HomeStayDeXuatAI {
    maHomeStay: number;
    tenHomeStay: string;
    diaChi: string;
    tinhThanh: string;
    phuongXa: string;
    theLoaiHomeStay: string;
    danhSachPhong: PhongDeXuatAI[];
    tongTien: number | null;
     giaThapNhat?: number | null;
}

export interface PhongDeXuatAI {
    maPhong: number;
    tenPhong: string;
    loaiPhong: string;
    sucChuaNguoiLon: number;
    sucChuaTreEm: number;
    tongTien: number | null;
}


export interface Message {
    id: number;
    content: string;
    sender: "user" | "bot";
    time: string;
     results?: HomeStayDeXuatAI[];
}