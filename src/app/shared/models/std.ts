

export interface Istd {
    fname: string;
    lname: string;
    email: string;
    contact: number;
    stdId: string;
    isActive: boolean;
}

export interface Ires<T> {
    msg : string
    data : T
}


