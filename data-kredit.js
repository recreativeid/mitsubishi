// Complete 100% Data from all 3 Mitsubishi DSF PDFs
const PDF_KREDIT_DATA = {
  xforce: {
    title: 'Paket Kredit New Xforce & Xforce HEV',
    subtitle: 'DP Rendah 10% · Special Balloon Payment 20% · Paket Bunga Spesial 0% 1 Tahun (DP 55%)',
    notes: [
      '1. Simulasi menggunakan skema ADDM dimana angsuran pertama termasuk dalam TDP.',
      '2. TDP sudah termasuk biaya DP Murni, Angsuran 1, Biaya administrasi, dan Asuransi.',
      '3. Harga kendaraan belum termasuk penambahan biaya Warna Putih (1,5 juta), Two Tone (2,5 juta), dan Paket Premium (25 juta).',
      '4. TDP belum termasuk Diskon dan Cashback.',
      '5. Paket berlaku untuk periode bulan Juli 2026 (dapat berubah sewaktu-waktu).'
    ],
    groups: [
      {
        badge: 'DP 10% · DP RENDAH & BUNGA RINGAN',
        cols: ['Tipe Kendaraan', 'OTR', 'Tenor', 'TDP', 'Angsuran / Bln'],
        rows: [
          ['New Xforce HEV', '447.000.000', '11 Bln', '88.634.500', '34.641.000'],
          ['New Xforce HEV', '447.000.000', '23 Bln', '72.069.000', '18.045.000'],
          ['New Xforce HEV', '447.000.000', '35 Bln', '66.459.000', '12.408.000'],
          ['New Xforce HEV', '447.000.000', '47 Bln', '64.057.500', '9.974.000'],
          ['New Xforce HEV', '447.000.000', '59 Bln', '62.732.200', '8.619.000'],
          ['New Xforce HEV', '447.000.000', '71 Bln', '61.977.200', '7.834.000'],
          ['New Xforce Ultimate', '402.000.000', '11 Bln', '80.227.200', '31.154.000'],
          ['New Xforce Ultimate', '402.000.000', '23 Bln', '65.329.700', '16.256.000'],
          ['New Xforce Ultimate', '402.000.000', '35 Bln', '60.268.500', '11.195.000'],
          ['New Xforce Ultimate', '402.000.000', '47 Bln', '58.072.700', '8.999.000'],
          ['New Xforce Ultimate', '402.000.000', '59 Bln', '56.850.000', '7.776.000'],
          ['New Xforce Ultimate', '402.000.000', '71 Bln', '56.171.800', '7.068.000'],
          ['New Xforce Exceed', '390.000.000', '11 Bln', '81.775.200', '30.224.000'],
          ['New Xforce Exceed', '390.000.000', '23 Bln', '67.262.600', '15.771.000'],
          ['New Xforce Exceed', '390.000.000', '35 Bln', '62.352.500', '10.861.000'],
          ['New Xforce Exceed', '390.000.000', '47 Bln', '60.222.300', '8.731.000'],
          ['New Xforce Exceed', '390.000.000', '59 Bln', '59.096.100', '7.545.000'],
          ['New Xforce Exceed', '390.000.000', '71 Bln', '58.439.100', '6.858.000']
        ]
      },
      {
        badge: 'DP 20% · SPECIAL BALLOON PAYMENT',
        cols: ['Tipe Kendaraan', 'OTR', 'Tenor', 'TDP', 'Angsuran', 'Angsuran Akhir'],
        rows: [
          ['New Xforce HEV', '447.000.000', '11 Bln', '119.119.200', '17.624.000', '178.800.000'],
          ['New Xforce HEV', '447.000.000', '23 Bln', '111.062.800', '9.567.000', '178.800.000'],
          ['New Xforce HEV', '447.000.000', '35 Bln', '108.808.300', '7.313.000', '178.800.000'],
          ['New Xforce HEV', '447.000.000', '47 Bln', '108.289.400', '6.794.000', '156.450.000'],
          ['New Xforce HEV', '447.000.000', '59 Bln', '108.479.600', '6.984.000', '134.100.000'],
          ['New Xforce Ultimate', '402.000.000', '11 Bln', '107.535.000', '15.849.000', '160.800.000'],
          ['New Xforce Ultimate', '402.000.000', '23 Bln', '100.318.700', '8.633.000', '160.800.000'],
          ['New Xforce Ultimate', '402.000.000', '35 Bln', '98.301.500', '6.616.000', '160.800.000'],
          ['New Xforce Ultimate', '402.000.000', '47 Bln', '97.827.300', '6.142.000', '140.700.000'],
          ['New Xforce Ultimate', '402.000.000', '59 Bln', '98.032.700', '6.347.000', '120.600.000'],
          ['New Xforce Exceed', '390.000.000', '11 Bln', '108.267.900', '15.376.000', '156.000.000'],
          ['New Xforce Exceed', '390.000.000', '23 Bln', '101.267.100', '8.376.000', '156.000.000'],
          ['New Xforce Exceed', '390.000.000', '35 Bln', '99.310.200', '6.419.000', '156.000.000'],
          ['New Xforce Exceed', '390.000.000', '47 Bln', '98.850.200', '5.959.000', '136.500.000'],
          ['New Xforce Exceed', '390.000.000', '59 Bln', '98.982.600', '6.091.000', '117.000.000']
        ]
      },
      {
        badge: 'DP 55% · PAKET BUNGA SPESIAL 0% (1 TAHUN)',
        cols: ['Tipe Kendaraan', 'OTR', 'Tenor', 'TDP', 'Angsuran / Bln'],
        rows: [
          ['New Xforce HEV', '447.000.000', '11 Bln', '265.143.000', '16.763.000'],
          ['New Xforce HEV', '447.000.000', '23 Bln', '263.604.000', '8.430.000'],
          ['New Xforce Ultimate', '402.000.000', '11 Bln', '236.205.000', '15.075.000'],
          ['New Xforce Ultimate', '402.000.000', '23 Bln', '237.491.000', '7.607.000'],
          ['New Xforce Exceed', '390.000.000', '11 Bln', '229.155.000', '14.625.000'],
          ['New Xforce Exceed', '390.000.000', '23 Bln', '234.342.000', '7.380.000']
        ]
      }
    ]
  },

  bunga0: {
    title: 'Paket Kredit Mitsubishi Bunga 0% hingga 2 Tahun',
    subtitle: 'Destinator (DP 65%) · New Pajero Sport (DP 65%) · New Xpander Cross (DP 60%) · New Xpander (DP 60%)',
    notes: [
      '1. Perhitungan menggunakan skema ADDM (TDP termasuk cicilan pertama).',
      '2. Perhitungan menggunakan Asuransi kombinasi + TJH 10 Juta.',
      '3. Pajero Sport White Color +3.000.000; Xpander / Xpander Cross / Xforce White Color +1.500.000.',
      '4. *Khusus Xpander Exceed CVT/MT Bunga 0% - 1 Tahun DP 30%, 2 Tahun DP 60%, 3 Tahun DP 70%.',
      '5. Berlaku selama Oktober 2026 (dapat berubah sewaktu-waktu).'
    ],
    groups: [
      {
        badge: 'DESTINATOR · DP 65% - ADDM',
        cols: ['Tipe Kendaraan', 'OTR', 'Tenor', 'Angsuran / Bln', 'TDP'],
        rows: [
          ['Destinator 55th Anniversary Edition', '528.500.000', '11 Bln', '15.415.000', '369.212.000'],
          ['Destinator 55th Anniversary Edition', '528.500.000', '23 Bln', '8.168.000', '361.995.000'],
          ['Destinator Ultimate Premium', '523.000.000', '11 Bln', '15.255.000', '365.411.000'],
          ['Destinator Ultimate Premium', '523.000.000', '23 Bln', '8.083.000', '358.269.000'],
          ['Destinator Ultimate', '492.000.000', '11* Bln', '14.350.000', '343.984.000'],
          ['Destinator Ultimate', '492.000.000', '23 Bln', '7.604.000', '337.268.000'],
          ['Destinator Exceed', '435.000.000', '11* Bln', '12.688.000', '304.588.000'],
          ['Destinator Exceed', '435.000.000', '23 Bln', '6.724.000', '298.654.000'],
          ['Destinator GLS', '406.000.000', '11* Bln', '11.842.000', '284.544.000'],
          ['Destinator GLS', '406.000.000', '23 Bln', '6.303.000', '279.035.000']
        ]
      },
      {
        badge: 'NEW PAJERO SPORT · DP 65% - ADDM',
        cols: ['Tipe Kendaraan', 'OTR', 'Tenor', 'Angsuran / Bln', 'TDP'],
        rows: [
          ['Pajero Sport Dakar Ultimate 4x4 AT', '812.000.000', '11 Bln', '23.684.000', '562.640.000'],
          ['Pajero Sport Dakar Ultimate 4x4 AT', '812.000.000', '23 Bln', '12.609.000', '552.895.000'],
          ['Pajero Sport Dakar Ultimate 4x2 AT', '747.000.000', '11 Bln', '21.788.000', '518.932.000'],
          ['Pajero Sport Dakar Ultimate 4x2 AT', '747.000.000', '23 Bln', '11.600.000', '510.074.000'],
          ['Pajero Sport Dakar 4x2 AT', '700.000.000', '11 Bln', '29.167.000', '381.697.000'],
          ['Pajero Sport Dakar 4x2 AT', '700.000.000', '23 Bln', '8.824.000', '502.684.000'],
          ['Pajero Sport GLX 4x4 MT', '650.000.000', '11 Bln', '18.959.000', '451.889.000'],
          ['Pajero Sport GLX 4x4 MT', '650.000.000', '23 Bln', '10.094.000', '444.354.000'],
          ['Pajero Sport Exceed 4x2 AT', '637.000.000', '11 Bln', '18.580.000', '442.904.000'],
          ['Pajero Sport Exceed 4x2 AT', '637.000.000', '23 Bln', '9.893.000', '435.547.000'],
          ['Pajero Sport Exceed 4x2 MT', '622.000.000', '11 Bln', '18.142.000', '432.536.000'],
          ['Pajero Sport Exceed 4x2 MT', '622.000.000', '23 Bln', '9.660.000', '425.384.000']
        ]
      },
      {
        badge: 'NEW XPANDER CROSS · DP 60% - ADDM',
        cols: ['Tipe Kendaraan', 'OTR', 'Tenor', 'Angsuran / Bln', 'TDP'],
        rows: [
          ['Xpander Cross CVT', '426.500.000', '11 Bln', '14.217.000', '277.865.000'],
          ['Xpander Cross CVT', '426.500.000', '23 Bln', '6.267.000', '292.570.000'],
          ['Xpander Cross MT', '394.000.000', '11 Bln', '13.134.000', '260.753.000'],
          ['Xpander Cross MT', '394.000.000', '23 Bln', '5.814.000', '274.464.000']
        ]
      },
      {
        badge: 'NEW XPANDER · DP 60% - ADDM',
        cols: ['Tipe Kendaraan', 'OTR', 'Tenor', 'Angsuran / Bln', 'TDP'],
        rows: [
          ['Xpander Ultimate CVT', '401.500.000', '11 Bln', '13.384.000', '261.732.000'],
          ['Xpander Ultimate CVT', '401.500.000', '23 Bln', '5.925.000', '275.678.000'],
          ['Xpander Ultimate MT', '376.000.000', '11 Bln', '12.534.000', '248.961.000'],
          ['Xpander Ultimate MT', '376.000.000', '23 Bln', '5.549.000', '262.106.000'],
          ['Xpander Exceed Tourer CVT', '352.500.000', '11 Bln', '20.563.000', '137.927.000'],
          ['Xpander Exceed Tourer CVT', '352.500.000', '23 Bln', '5.937.000', '229.081.000'],
          ['Xpander Exceed Tourer MT*', '340.500.000', '11 Bln', '19.863.000', '133.366.000'],
          ['Xpander Exceed Tourer MT*', '340.500.000', '23 Bln', '5.735.000', '221.418.000'],
          ['Xpander GLS CVT', '337.000.000', '11 Bln', '11.234.000', '223.410.000'],
          ['Xpander GLS CVT', '337.000.000', '23 Bln', '4.974.000', '235.331.000'],
          ['Xpander GLS MT', '327.000.000', '11 Bln', '10.900.000', '216.859.000'],
          ['Xpander GLS MT', '327.000.000', '23 Bln', '4.826.000', '228.465.000']
        ]
      }
    ]
  },

  bungaRingan: {
    title: 'Paket Bunga Ringan Mitsubishi (Tenor s/d 71 Bulan)',
    subtitle: 'Destinator · New Pajero Sport · New Xpander · New Xpander Cross (Skema ADDM)',
    notes: [
      '1. Perhitungan menggunakan skema ADDM (TDP termasuk cicilan pertama).',
      '2. Perhitungan menggunakan Asuransi kombinasi + TJH 10 Juta.',
      '3. *Xforce & Xpander/Xpander Cross Bunga 0% 2 Tahun berlaku khusus minimum DP 55%.',
      '4. Xpander & Xforce White Color +1.500.000; Pajero Sport White Color +3.000.000.',
      '5. Berlaku selama Oktober 2026 (dapat berubah sewaktu-waktu).'
    ],
    groups: [
      {
        badge: 'DESTINATOR · PAKET BUNGA RINGAN (TENOR 11–71 BLN)',
        cols: ['Tipe Kendaraan', 'OTR', 'Tenor', 'Angsuran / Bln', 'TDP'],
        rows: [
          ['Destinator 55th Anniversary', '528.500.000', '11 Bln', '36.474.000', '152.446.000'],
          ['Destinator 55th Anniversary', '528.500.000', '23 Bln', '18.960.000', '134.962.000'],
          ['Destinator 55th Anniversary', '528.500.000', '35 Bln', '13.148.000', '129.180.000'],
          ['Destinator 55th Anniversary', '528.500.000', '47 Bln', '10.614.000', '126.676.000'],
          ['Destinator 55th Anniversary', '528.500.000', '59 Bln', '9.218.000', '125.310.000'],
          ['Destinator 55th Anniversary', '528.500.000', '71 Bln', '8.449.000', '124.571.000'],
          ['Destinator Ultimate Premium', '523.000.000', '11 Bln', '36.094.000', '150.900.000'],
          ['Destinator Ultimate Premium', '523.000.000', '23 Bln', '18.763.000', '133.599.000'],
          ['Destinator Ultimate Premium', '523.000.000', '35 Bln', '13.011.000', '127.877.000'],
          ['Destinator Ultimate Premium', '523.000.000', '47 Bln', '10.504.000', '125.400.000'],
          ['Destinator Ultimate Premium', '523.000.000', '59 Bln', '9.122.000', '124.048.000'],
          ['Destinator Ultimate Premium', '523.000.000', '71 Bln', '8.361.000', '123.317.000'],
          ['Destinator Ultimate', '492.000.000', '11 Bln', '33.955.000', '142.189.000'],
          ['Destinator Ultimate', '492.000.000', '23 Bln', '17.651.000', '125.915.000'],
          ['Destinator Ultimate', '492.000.000', '35 Bln', '12.240.000', '120.534.000'],
          ['Destinator Ultimate', '492.000.000', '47 Bln', '9.882.000', '118.206.000'],
          ['Destinator Ultimate', '492.000.000', '59 Bln', '8.595.000', '116.949.000'],
          ['Destinator Ultimate', '492.000.000', '71 Bln', '7.878.000', '116.262.000'],
          ['Destinator Exceed', '435.000.000', '11 Bln', '30.021.000', '126.171.000'],
          ['Destinator Exceed', '435.000.000', '23 Bln', '15.607.000', '111.787.000'],
          ['Destinator Exceed', '435.000.000', '35 Bln', '10.842.000', '107.052.000'],
          ['Destinator Exceed', '435.000.000', '47 Bln', '8.767.000', '105.007.000'],
          ['Destinator Exceed', '435.000.000', '59 Bln', '7.626.000', '103.896.000'],
          ['Destinator Exceed', '435.000.000', '71 Bln', '6.990.000', '103.290.000'],
          ['Destinator GLS', '406.000.000', '11 Bln', '28.020.000', '118.022.000'],
          ['Destinator GLS', '406.000.000', '23 Bln', '14.594.000', '104.626.000'],
          ['Destinator GLS', '406.000.000', '35 Bln', '10.138.000', '100.200.000'],
          ['Destinator GLS', '406.000.000', '47 Bln', '8.198.000', '98.290.000'],
          ['Destinator GLS', '406.000.000', '59 Bln', '7.131.000', '97.253.000'],
          ['Destinator GLS', '406.000.000', '71 Bln', '6.536.000', '96.688.000']
        ]
      },
      {
        badge: 'NEW PAJERO SPORT · PAKET BUNGA RINGAN (TENOR 11–59 BLN)',
        cols: ['Tipe Kendaraan', 'OTR', 'Tenor', 'Angsuran / Bln', 'TDP'],
        rows: [
          ['Pajero Sport Dakar Ultimate 4x4 AT', '812.000.000', '11 Bln', '55.903.000', '230.759.000'],
          ['Pajero Sport Dakar Ultimate 4x4 AT', '812.000.000', '23 Bln', '29.332.000', '204.218.000'],
          ['Pajero Sport Dakar Ultimate 4x4 AT', '812.000.000', '35 Bln', '20.515.000', '195.431.000'],
          ['Pajero Sport Dakar Ultimate 4x4 AT', '812.000.000', '47 Bln', '16.264.000', '191.210.000'],
          ['Pajero Sport Dakar Ultimate 4x4 AT', '812.000.000', '59 Bln', '14.073.000', '189.049.000'],
          ['Pajero Sport Dakar Ultimate 4x2 AT', '747.000.000', '11 Bln', '51.428.000', '213.722.000'],
          ['Pajero Sport Dakar Ultimate 4x2 AT', '747.000.000', '23 Bln', '26.984.000', '189.308.000'],
          ['Pajero Sport Dakar Ultimate 4x2 AT', '747.000.000', '35 Bln', '18.874.000', '181.228.000'],
          ['Pajero Sport Dakar Ultimate 4x2 AT', '747.000.000', '47 Bln', '14.963.000', '177.347.000'],
          ['Pajero Sport Dakar Ultimate 4x2 AT', '747.000.000', '59 Bln', '12.947.000', '175.361.000'],
          ['Pajero Sport Dakar 4x2 AT', '700.000.000', '11 Bln', '48.262.000', '192.092.000'],
          ['Pajero Sport Dakar 4x2 AT', '700.000.000', '23 Bln', '25.153.000', '169.013.000'],
          ['Pajero Sport Dakar 4x2 AT', '700.000.000', '35 Bln', '17.479.000', '161.369.000'],
          ['Pajero Sport Dakar 4x2 AT', '700.000.000', '47 Bln', '13.989.000', '157.909.000'],
          ['Pajero Sport Dakar 4x2 AT', '700.000.000', '59 Bln', '12.090.000', '156.040.000'],
          ['Pajero Sport Exceed 4x2 AT', '637.000.000', '11 Bln', '43.919.000', '182.893.000'],
          ['Pajero Sport Exceed 4x2 AT', '637.000.000', '23 Bln', '22.890.000', '161.894.000'],
          ['Pajero Sport Exceed 4x2 AT', '637.000.000', '35 Bln', '15.907.000', '154.941.000'],
          ['Pajero Sport Exceed 4x2 AT', '637.000.000', '47 Bln', '12.730.000', '151.794.000'],
          ['Pajero Sport Exceed 4x2 AT', '637.000.000', '59 Bln', '11.003.000', '150.097.000'],
          ['Pajero Sport Exceed 4x2 MT', '622.000.000', '11 Bln', '42.884.000', '178.678.000'],
          ['Pajero Sport Exceed 4x2 MT', '622.000.000', '23 Bln', '22.351.000', '158.175.000'],
          ['Pajero Sport Exceed 4x2 MT', '622.000.000', '35 Bln', '15.532.000', '151.386.000'],
          ['Pajero Sport Exceed 4x2 MT', '622.000.000', '47 Bln', '12.431.000', '148.315.000'],
          ['Pajero Sport Exceed 4x2 MT', '622.000.000', '59 Bln', '10.744.000', '146.658.000'],
          ['Pajero Sport GLX 4x4 MT', '650.000.000', '11 Bln', '44.815.000', '186.545.000'],
          ['Pajero Sport GLX 4x4 MT', '650.000.000', '23 Bln', '23.357.000', '165.117.000'],
          ['Pajero Sport GLX 4x4 MT', '650.000.000', '35 Bln', '16.231.000', '158.021.000'],
          ['Pajero Sport GLX 4x4 MT', '650.000.000', '47 Bln', '12.990.000', '154.810.000'],
          ['Pajero Sport GLX 4x4 MT', '650.000.000', '59 Bln', '11.227.000', '153.077.000']
        ]
      },
      {
        badge: 'NEW XPANDER & XPANDER CROSS · PAKET BUNGA RINGAN (TENOR 11–59 BLN)',
        cols: ['Tipe Kendaraan', 'OTR', 'Tenor', 'Angsuran / Bln', 'TDP'],
        rows: [
          ['Xpander Cross 4x2 CVT Premium', '426.500.000', '11 Bln', '27.717.000', '143.390.000'],
          ['Xpander Cross 4x2 CVT Premium', '426.500.000', '23 Bln', '14.509.000', '130.212.000'],
          ['Xpander Cross 4x2 CVT Premium', '426.500.000', '35 Bln', '10.035.000', '125.768.000'],
          ['Xpander Cross 4x2 CVT Premium', '426.500.000', '47 Bln', '8.152.000', '123.915.000'],
          ['Xpander Cross 4x2 CVT Premium', '426.500.000', '59 Bln', '7.110.000', '122.903.000'],
          ['Xpander Cross 4x2 MT', '394.000.000', '11 Bln', '25.605.000', '136.624.000'],
          ['Xpander Cross 4x2 MT', '394.000.000', '23 Bln', '13.430.000', '124.479.000'],
          ['Xpander Cross 4x2 MT', '394.000.000', '35 Bln', '9.289.000', '120.369.000'],
          ['Xpander Cross 4x2 MT', '394.000.000', '47 Bln', '7.546.000', '118.655.000'],
          ['Xpander Cross 4x2 MT', '394.000.000', '59 Bln', '6.581.000', '117.721.000'],
          ['New Xpander Ultimate 4x2 CVT', '401.500.000', '11 Bln', '26.092.000', '135.215.000'],
          ['New Xpander Ultimate 4x2 CVT', '401.500.000', '23 Bln', '13.686.000', '122.839.000'],
          ['New Xpander Ultimate 4x2 CVT', '401.500.000', '35 Bln', '9.466.000', '118.649.000'],
          ['New Xpander Ultimate 4x2 CVT', '401.500.000', '47 Bln', '7.689.000', '116.902.000'],
          ['New Xpander Ultimate 4x2 CVT', '401.500.000', '59 Bln', '6.706.000', '115.949.000'],
          ['New Xpander Ultimate 4x2 MT', '376.000.000', '11 Bln', '24.435.000', '130.562.000'],
          ['New Xpander Ultimate 4x2 MT', '376.000.000', '23 Bln', '12.817.000', '118.974.000'],
          ['New Xpander Ultimate 4x2 MT', '376.000.000', '35 Bln', '8.865.000', '115.052.000'],
          ['New Xpander Ultimate 4x2 MT', '376.000.000', '47 Bln', '7.201.000', '113.418.000'],
          ['New Xpander Ultimate 4x2 MT', '376.000.000', '59 Bln', '6.281.000', '112.528.000'],
          ['New Xpander Exceed Tourer 4x2 CVT', '352.500.000', '11 Bln', '22.908.000', '122.647.000'],
          ['New Xpander Exceed Tourer 4x2 CVT', '352.500.000', '23 Bln', '12.016.000', '111.786.000'],
          ['New Xpander Exceed Tourer 4x2 CVT', '352.500.000', '35 Bln', '8.312.000', '108.111.000'],
          ['New Xpander Exceed Tourer 4x2 CVT', '352.500.000', '47 Bln', '6.752.000', '106.581.000'],
          ['New Xpander Exceed Tourer 4x2 CVT', '352.500.000', '59 Bln', '5.889.000', '105.749.000'],
          ['New Xpander Exceed Tourer 4x2 MT', '340.500.000', '11 Bln', '22.128.000', '118.606.000'],
          ['New Xpander Exceed Tourer 4x2 MT', '340.500.000', '23 Bln', '11.607.000', '108.115.000'],
          ['New Xpander Exceed Tourer 4x2 MT', '340.500.000', '35 Bln', '8.029.000', '104.567.000'],
          ['New Xpander Exceed Tourer 4x2 MT', '340.500.000', '47 Bln', '6.522.000', '103.090.000'],
          ['New Xpander Exceed Tourer 4x2 MT', '340.500.000', '59 Bln', '5.689.000', '102.287.000'],
          ['New Xpander GLS 4x2 CVT', '337.000.000', '11 Bln', '21.901.000', '117.427.000'],
          ['New Xpander GLS 4x2 CVT', '337.000.000', '23 Bln', '11.488.000', '107.045.000'],
          ['New Xpander GLS 4x2 CVT', '337.000.000', '35 Bln', '7.947.000', '103.533.000'],
          ['New Xpander GLS 4x2 CVT', '337.000.000', '47 Bln', '6.455.000', '102.072.000'],
          ['New Xpander GLS 4x2 CVT', '337.000.000', '59 Bln', '5.631.000', '101.277.000'],
          ['New Xpander GLS 4x2 MT', '327.000.000', '11 Bln', '21.251.000', '114.059.000'],
          ['New Xpander GLS 4x2 MT', '327.000.000', '23 Bln', '11.147.000', '103.986.000'],
          ['New Xpander GLS 4x2 MT', '327.000.000', '35 Bln', '7.711.000', '100.580.000'],
          ['New Xpander GLS 4x2 MT', '327.000.000', '47 Bln', '6.264.000', '99.162.000'],
          ['New Xpander GLS 4x2 MT', '327.000.000', '59 Bln', '5.464.000', '98.392.000']
        ]
      }
    ]
  }
};
