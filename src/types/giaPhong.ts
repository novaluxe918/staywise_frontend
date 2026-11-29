export interface GiaPhongRequest {
    id?: number | null;
    maPhong?: number;
    giaPhong?: number;
    ngayBatDau?: string;
    ngayKetThuc?: string;
}

export interface GiaPhong {
    id: number;
    maPhong: number;
    tenPhong: string;
    giaPhong: number;
    ngayBatDau: string;
    ngayKetThuc: string;
}

export interface GiaPhongTheoPhong {
    id: number;
    maPhong: number;
    tenPhong: string;
    giaPhong: number;
    ngayBatDau: string;
    ngayKetThuc: string;
}

export interface AiPricePrediction {
    predictedPrice: number;
    confidence?: number;
    currency: string;
    priceRange: {
        min: number;
        max: number;
    };
    analysis: string;
}