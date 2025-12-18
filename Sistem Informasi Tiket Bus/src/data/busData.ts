interface BusSchedule {
  time: string;
  licensePlate: string;
  price: number;
}

interface BusData {
  [departure: string]: {
    [destination: string]: BusSchedule[];
  };
}

export const busData: BusData = {
  Jakarta: {
    Bandung: [
      { time: '06:00', licensePlate: 'B 1234 ABC', price: 75000 },
      { time: '09:00', licensePlate: 'B 2345 BCD', price: 75000 },
      { time: '12:00', licensePlate: 'B 3456 CDE', price: 80000 },
      { time: '15:00', licensePlate: 'B 4567 DEF', price: 80000 },
      { time: '18:00', licensePlate: 'B 5678 EFG', price: 85000 },
    ],
    Yogyakarta: [
      { time: '07:00', licensePlate: 'B 6789 FGH', price: 150000 },
      { time: '10:00', licensePlate: 'B 7890 GHI', price: 150000 },
      { time: '14:00', licensePlate: 'B 8901 HIJ', price: 160000 },
      { time: '19:00', licensePlate: 'B 9012 IJK', price: 170000 },
    ],
    Surabaya: [
      { time: '08:00', licensePlate: 'B 1122 JKL', price: 200000 },
      { time: '11:00', licensePlate: 'B 2233 KLM', price: 200000 },
      { time: '16:00', licensePlate: 'B 3344 LMN', price: 210000 },
      { time: '20:00', licensePlate: 'B 4455 MNO', price: 220000 },
    ],
  },
  Bandung: {
    Jakarta: [
      { time: '06:30', licensePlate: 'D 5566 NOP', price: 75000 },
      { time: '09:30', licensePlate: 'D 6677 OPQ', price: 75000 },
      { time: '12:30', licensePlate: 'D 7788 PQR', price: 80000 },
      { time: '15:30', licensePlate: 'D 8899 QRS', price: 80000 },
      { time: '18:30', licensePlate: 'D 9900 RST', price: 85000 },
    ],
    Yogyakarta: [
      { time: '07:30', licensePlate: 'D 1011 STU', price: 140000 },
      { time: '13:00', licensePlate: 'D 1112 TUV', price: 140000 },
      { time: '17:00', licensePlate: 'D 1213 UVW', price: 150000 },
    ],
    Semarang: [
      { time: '08:00', licensePlate: 'D 1314 VWX', price: 120000 },
      { time: '14:00', licensePlate: 'D 1415 WXY', price: 120000 },
      { time: '19:00', licensePlate: 'D 1516 XYZ', price: 130000 },
    ],
  },
  Yogyakarta: {
    Jakarta: [
      { time: '07:00', licensePlate: 'AB 1617 ABC', price: 150000 },
      { time: '11:00', licensePlate: 'AB 1718 BCD', price: 150000 },
      { time: '16:00', licensePlate: 'AB 1819 CDE', price: 160000 },
      { time: '20:00', licensePlate: 'AB 1920 DEF', price: 170000 },
    ],
    Bandung: [
      { time: '06:00', licensePlate: 'AB 2021 EFG', price: 140000 },
      { time: '12:00', licensePlate: 'AB 2122 FGH', price: 140000 },
      { time: '18:00', licensePlate: 'AB 2223 GHI', price: 150000 },
    ],
    Surabaya: [
      { time: '08:30', licensePlate: 'AB 2324 HIJ', price: 100000 },
      { time: '13:30', licensePlate: 'AB 2425 IJK', price: 100000 },
      { time: '17:30', licensePlate: 'AB 2526 JKL', price: 110000 },
    ],
  },
  Surabaya: {
    Jakarta: [
      { time: '07:30', licensePlate: 'L 2627 KLM', price: 200000 },
      { time: '12:30', licensePlate: 'L 2728 LMN', price: 200000 },
      { time: '17:30', licensePlate: 'L 2829 MNO', price: 210000 },
      { time: '21:00', licensePlate: 'L 2930 NOP', price: 220000 },
    ],
    Yogyakarta: [
      { time: '06:00', licensePlate: 'L 3031 OPQ', price: 100000 },
      { time: '11:00', licensePlate: 'L 3132 PQR', price: 100000 },
      { time: '15:00', licensePlate: 'L 3233 QRS', price: 110000 },
    ],
    Malang: [
      { time: '08:00', licensePlate: 'L 3334 RST', price: 50000 },
      { time: '11:00', licensePlate: 'L 3435 STU', price: 50000 },
      { time: '14:00', licensePlate: 'L 3536 TUV', price: 55000 },
      { time: '17:00', licensePlate: 'L 3637 UVW', price: 55000 },
    ],
  },
  Semarang: {
    Jakarta: [
      { time: '07:00', licensePlate: 'H 3738 VWX', price: 180000 },
      { time: '13:00', licensePlate: 'H 3839 WXY', price: 180000 },
      { time: '19:00', licensePlate: 'H 3940 XYZ', price: 190000 },
    ],
    Bandung: [
      { time: '08:00', licensePlate: 'H 4041 ABC', price: 120000 },
      { time: '14:00', licensePlate: 'H 4142 BCD', price: 120000 },
      { time: '20:00', licensePlate: 'H 4243 CDE', price: 130000 },
    ],
    Surabaya: [
      { time: '09:00', licensePlate: 'H 4344 DEF', price: 90000 },
      { time: '15:00', licensePlate: 'H 4445 EFG', price: 90000 },
      { time: '21:00', licensePlate: 'H 4546 FGH', price: 95000 },
    ],
  },
};
