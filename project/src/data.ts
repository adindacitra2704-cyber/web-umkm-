import { Product, Review, GalleryItem, Transaction } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'food-1',
    name: 'Sate Taichan Daging + Lontong',
    category: 'Makanan',
    price: 28000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAszStyzmK3ZEK1cdR2uDOc0jPx9VJb3oR0t9qEyQuvS0t-MIoPNZhw5JKsvxdJF7gAX1pIMbgjfp3bnTB30PXwmxq2Q9wtzcY3TK7uYqXP5or_2RA4SbM0ubECBuzcPO5sbkfIBPFRovSYexABHcjzFJUEmB6fbeuYv5sbEHCsEpCLVMrcODLdYBTjiE04OkEJuLSFvSNdYrzccKNgHIB6Cqqpvjfl_afUi0ou8e5Fvm06EP-NmIRN',
    isBestSeller: true,
    stock: 45,
    description: 'Sate ayam bakar khas taichan yang gurih dan juicy, disajikan dengan lontong lembut dan sambal korek super pedas yang meledak di mulut.'
  },
  {
    id: 'food-2',
    name: 'Nasi Goreng Kampung',
    category: 'Makanan',
    price: 25000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzdXPQb3TdsCxYV_AS7zI5rL7AozJH1SRBNOAZk_M6GVexcgSG6q5DTCx5wnOraHXoPcqfJyR5zcpb4iLF1YxdC9KfGOOQ0koyBEYDzebWfYIt0UzMQumQDjaY0iIjfHIdGZcFPRrWPlm8RpLTxHK3ipZmDRnb3PokiXYmdnSr_alnH_cRqAou1NIJDAcAo6NF1IGk6v3l0CnQmpqkxqLqLpkIh2lXOd0cPqq9n5a_s0EZ3lIcswxk',
    isBestSeller: true,
    stock: 30,
    description: 'Nasi goreng tradisional dengan racikan bumbu khas pedesaan, dilengkapi telur mata sapi, kerupuk renyah, dan irisan timun segar.'
  },
  {
    id: 'food-3',
    name: 'Ketan Susu Durian',
    category: 'Makanan',
    price: 22000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5A3WwyMjKDi1_TTWYL2a7v9y2DJj0osrp0zS3ubm_hKcHgX-vjNyChj47UcHLbyfPaOIvLFY7XDQ0W_OGhYMUK2MlHyAOWMdXdIf-Dwh15ISoEQquVmwy-KoMcF5Y239F4D9OnTWEGdqiV6mMoHHuVeaCPiZQP5uxhSEs3a7Tch3RlQ7qqTJRjFbisffBpoufYaRysOI2GqitLkjmTVXdkl9UUnmE12rkBDcsz3cwdGUfxeWnj64O',
    isBestSeller: true,
    stock: 20,
    description: 'Ketan pulen hangat disiram susu kental manis premium dan disajikan dengan daging buah durian asli yang creamy, legit, dan melimpah.'
  },
  {
    id: 'food-4',
    name: 'Sate Taichan Daging',
    category: 'Makanan',
    price: 24000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCndcBzCjJxJRWuJBFnO6wbV53V-t1fHZT-MvuabBpAUw2Ry0bSvOFx2ONC1SezOcOurIOn7hLUFCxxhNSD6kr4Vvsivfbu3n9cQ03zfO1wFPPi6Wbw3V8mlme1TlpDLIWo5oPjnqa4AdEL2EegmBpd1rqbCugU1aINqO1vmQc7CNe032sk4QvLn2S0ahhXzfDZ0J6zXHo0kbQgGS-subGMolrqtsIGrugyPAf0qNYu6Ph4JSG_p0B_',
    isBestSeller: false,
    stock: 50,
    description: '10 tusuk sate ayam taichan tanpa kulit, dibakar dengan bumbu jeruk nipis dan garam gurih, disajikan lengkap dengan sambal pedas khas.'
  },
  {
    id: 'food-5',
    name: 'Taichan Goreng + Lontong',
    category: 'Makanan',
    price: 26000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBBHcGqj6pqta6_uJHwy-h_PmVgsYR0Bji-2j9HzjiYWVaPhVKjjoq4b1kw-2Z1ebq2AaD86FLJzmkQPjnSZDgi6qvlztW8ULMwY4j-eYafIvgNNb1K_zn5LDX1vABpFtZHS5Q82H7YtQ_EHukm7BsvbUVYEys05-_lHRw2OHWv_D07v-5c4FsUbpC6yHYz2Fk8TM2Ctq5emYHT-4YrJe0eL6B7jM44a1U_uj-KVkdUNLhIq5lXceq9',
    isBestSeller: false,
    stock: 25,
    description: 'Sate taichan krispi yang digoreng garing di luar namun tetap lembut di dalam, disajikan dengan potongan lontong padat nan kenyal.'
  },
  {
    id: 'drink-1',
    name: 'Air Mineral',
    category: 'Minuman',
    price: 6000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHNglqX-SvyaFGyIScw5TsO8OkGc5UWdvMDoUNOakjj6smpo_0W1HLxf3w0TDS_QjRY8BazYESt2pQRmNIT0sh-sK6YgsUu8R-CO28-4tFYWpmD3kzX3Tn-WyJOgLY9uyPbqw_fSKQ5iJEa0GDJQXk3N7nWRRlCG7Dkq9uSORUkALJxipNPYAmyBWj8jbI_pxw9pLcHOLspOY8cWExYZKK81ZXbfgFOev4YNrTsyn8iDU5ECHOVGpS',
    isBestSeller: false,
    stock: 100,
    description: 'Air mineral kemasan botol dingin yang menyegarkan dahaga setelah menyantap hidangan pedas sate taichan.'
  },
  {
    id: 'drink-2',
    name: 'Jus Jeruk',
    category: 'Minuman',
    price: 12000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXzoUPqgLdHcBIaJKMLUENF5XgrTlDZtQ1fbGeUpCBs38CRTUJNDgzYGzLLw0H9FQUW4bciWzl2opfIZSkuGNonhI2hj1FVkw0_IVNjsjTmJLOVFiVCfQOAWHbONJ7OBFEutMt9t2cUtXBUoNEKjixmfA7kCIPVyNFf6DIn2qvg2BlF9BAxil9V2RZ_ZDo1u9kqt2_XzrVVUT4LwWCoEnth_BZnTMI0O1vd0qljfTn5VimpSr-1vRR',
    isBestSeller: false,
    stock: 40,
    description: 'Perasan buah jeruk segar pilihan yang kaya akan vitamin C, disajikan dingin dengan es batu kristal.'
  },
  {
    id: 'drink-3',
    name: 'Kopi Susu',
    category: 'Minuman',
    price: 15000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEDPXRjh-acbchRI8Nyq6bqjcpsxSfRZ2qBhE-HImjK3tPvFaYqkdKyAZNUpEaVvkd2PdgoJHJsyEcSOcR28sGJusWT57i6ciauaRrHN_tvDfwLSKso6CLAnp-Vg8uH7qLOD-30PlvI6Ow7AWr3-oNxa30-KRT3owqLRKCLpbEPtaHCjj0E2VQduIUKuMmxws5AcnKNSViUbgmz44vDi94bUh-pLOyd8aiB45qzNXbiLA-zVnC7ahs',
    isBestSeller: false,
    stock: 35,
    description: 'Racikan espresso blend dengan susu segar dan sirup gula aren murni, menciptakan rasa creamy dan manis yang pas.'
  },
  {
    id: 'drink-4',
    name: 'Coklat Dingin',
    category: 'Minuman',
    price: 14000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHOdMuHhDkTIB42XWHYAXjD0BQvbBdCBjZQfwL2jREthohycX6v4crK66AoCZ_dgHLYVbaGNrDP_vsjWMBTgsYhRlbvm5O2ggIOSmeNARAN8K8JammNTMj7SLkaBCnOKO2oagKtFr_S81BU6TYx4M-pbrnmv3O7mt9zBlitK93cr_x-Z8eYbM3Z3ORen-sgf-L0kB_fZ8RSTw1QccwbD-mg4JE7pacuWecQUi_0qkfKdX26_7kBbnx',
    isBestSeller: false,
    stock: 30,
    description: 'Minuman cokelat premium yang disajikan dingin, menghadirkan rasa manis-pahit cokelat asli yang lezat dan pekat.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Rian Wijaya',
    role: 'Pecinta Kuliner Pedas',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWDmVHp8XsJ64cEoCThcxmcv1q4E9HovD0I672l650FBFb1sE9Og4-wyrXSb0o3u-PdCXUYsO56GBFSJ46VZUN0fFYC_o14rjlTdUyvZ8JBuGLlgFDqzz9dehZ4zaB1nY7YrzA2CZKrlM_GxL3yL81bcDoE5kSAPUlg8UM1X4NNK7b5mwgzHJLz9Z1yyhIzLwI4gclLtW0_j-j9noOI2eDCekm1f3JGz0PXo6BF2ECGRcPUzPS-Hm6',
    comment: 'Sate taichannya gila sih! Sambalnya pas banget pedasnya, dagingnya juicy dan empuk. Gak heran jadi menu andalan setiap pesan di sini.',
    rating: 5
  },
  {
    id: 'rev-2',
    name: 'Siti Rahma',
    role: 'Food Blogger Jakarta',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBflZAyXtjX3BYa2a6zji3P34v-0qQ5pYDVH2e5StKj4atAd7aqM7vX8N3iMiVQ2kEAvKVxU-Q52AOR64_DKEqyukKF45fF01X4kLBkI9YBcPgKpKa1NcxGn3-Ca_ZvRXIUjg3JPowp0Vm-Qc9r1S5ypnUA65GgNU_SfoVzAPtHwUS9VrM68JDcQpRDhs5W7ue5md1Sw4Tt9NgY1q6F_-Wir4LhjP_jbZtzmu5U9s7UEd80eE3rfjgX',
    comment: 'Ketan susu duriannya juara banget! Durian aslinya melimpah ruah dan ketannya pulen beneran pas dipadukan manisnya susu kental manis.',
    rating: 5
  },
  {
    id: 'rev-3',
    name: 'Budi Santoso',
    role: 'Pelanggan Setia',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdjQBgrJtoOrIZiYIO5Vl7KOwbpTrewRXNje7ibfYMTLPiQ9sKPev7eWpu5i66l-1yUkUys13PzkjvS3vyiLd3eZRUk835kR7NVjCf97bU8EdhoFB9EmqqgVkHl3s5wckz3pu_QCQ9chIlUduuNupKvFlt7kEO5NwzvUUf7mwJqMPSLPtNzHvFczUqmLaFK6hsSWq-fMOp1TYn8a3QYQVqJ553hVl7VEFSHNxKEyxD6E0cwL3wWa69',
    comment: 'Nasi goreng kampungnya berasa banget bumbu rempahnya. Porsinya bikin kenyang dan masih hangat pas nyampe rumah. Sangat recommended!',
    rating: 5
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Pilihan Sate Terbaik',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-UnW1UE82qoJLrY5gynumrOgstt1VFPzGzZs4IMuWDu6d4Pm-4d_1WhDcNC32IQNU7RpAg2YJLbHf1j_OszhyCbwVZqiXoV3K5_P6uMqFpC3P7zI7ZGJ6zjrOf3JtLUcAzb-BmQ9-B6iJ5kF2latYo7L6lsIuC1NZ5nm6obGbsZT27-5YZYVvrKPwIPw4Y7Ol6pHowFYGztThOioxO6ZCg-UvjvuXFGzx6ASLTc1ve4p4aeZ6D7FT'
  },
  {
    id: 'gal-2',
    title: 'Bakar Sempurna',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDG9xKAa33L931Acg_cxcDEUeZOd78GBt-tM6fifq9zU7wLRLC2Ny6IqQ-kuALTCCSfz3zGvehFihUSZnlzN2IS9eG0uqzxOlZPy_wUm8-JLk5ho5hi3PoyzatfLp9LVMSh_uBVuBK6ezoj63e6tk2Ym-MAqtaKWZZn0yuUC7ebexc68DpVQypxRayuxcAQAKSmpNPsC4ZUqn2c2AEj68xok5iN7zVTyKle4lvDbkFg-ReDu0Hn7Lyt'
  },
  {
    id: 'gal-3',
    title: 'Ketan Durian Legit',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXNPKe8ZVnln5eanNuWGXZMqHE_NIzJvmSLND60q2Z6qp8EfzHM0Sk0SkXy9lsQG9sCdv96ZDHsbOvgm7fK2teKBwBhL84UbJIywjvvRRNheI9KdCKdbtJWBFaRsVLWBs-oFDw4Yt4uV01m8hWOsUEGYzsBwCViGylHK2ekj6PB4E1zIYQ6cRS5S_xJqLfkg4yuD9FtJj8abnwTXdQ_rV6sbhgW3Rl0WRK7Pn3ezL1iNhBPLTt0LQ9'
  },
  {
    id: 'gal-4',
    title: 'Sambal Super Pedas',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdhqbED_IGz0e0R-pxDGutArmMc8dsasywdrSzGMN0luFAKh49Cek3DiA6ni8gWi4ChLe6Hw-c1438i9j7U79d3aD5ocR5X28fkD3__pHXbBE1ez1mr_LnIB-p7ZlVs_w1K0x8OT1F2bcQ8oTAGHuQGhNgrqFmxrOEnKpwe17kn3uK_4UQRzbIRcpDIJ5gklS43DOxUjYKNayj44sBh8DmtvHPoovkOJqmTAkn1ploYDTDEDKi2fcD'
  },
  {
    id: 'gal-5',
    title: 'Sajian Rumah Cemilan',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFwoGLTU-NTRCYD1WX8gZ0KlGLOcEfnOa--TugPYG8ElU0_Vh2N1jaVRTZtYX0McuGVsC9oCKvLVi3gkoeekdRLVHdWjzL6GC9KP4V5PPnNYBoMaQoqrFqo_VbaG62IRgsrzCrIs06w_Xp1LWMwp82gg-8Dk1WAUw9udtIrQhAWPFKnFUwDddmVmvr69FxducJna9Guk1mufi2BIDqUYOoj7H6LkEAcrzl72u9mkd-Iz31ZUxoaW0R'
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    invoiceNo: 'MOCH-8819',
    customerName: 'Ahmad Fauzi',
    items: [
      { productName: 'Sate Taichan Daging + Lontong', quantity: 2, price: 28000 },
      { productName: 'Jus Jeruk', quantity: 2, price: 12000 }
    ],
    subtotal: 80000,
    discount: 8000,
    total: 72000,
    timestamp: new Date(Date.now() - 3600000 * 2.5).toISOString(), // 2.5 hours ago
    status: 'success',
    paymentMethod: 'QRIS'
  },
  {
    id: 'tx-2',
    invoiceNo: 'MOCH-8820',
    customerName: 'Clara Bella',
    items: [
      { productName: 'Ketan Susu Durian', quantity: 3, price: 22000 },
      { productName: 'Kopi Susu', quantity: 1, price: 15000 }
    ],
    subtotal: 81000,
    discount: 0,
    total: 81000,
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(), // 5 hours ago
    status: 'success',
    paymentMethod: 'DANA'
  },
  {
    id: 'tx-3',
    invoiceNo: 'MOCH-8821',
    customerName: 'Yusuf Gibran',
    items: [
      { productName: 'Nasi Goreng Kampung', quantity: 1, price: 25000 },
      { productName: 'Coklat Dingin', quantity: 1, price: 14000 }
    ],
    subtotal: 39000,
    discount: 3900,
    total: 35100,
    timestamp: new Date(Date.now() - 3600000 * 12).toISOString(), // 12 hours ago
    status: 'success',
    paymentMethod: 'GoPay'
  },
  {
    id: 'tx-4',
    invoiceNo: 'MOCH-8822',
    customerName: 'Sarah Amalia',
    items: [
      { productName: 'Taichan Goreng + Lontong', quantity: 2, price: 26000 },
      { productName: 'Air Mineral', quantity: 2, price: 6000 }
    ],
    subtotal: 64000,
    discount: 6400,
    total: 57600,
    timestamp: new Date(Date.now() - 3600000 * 24).toISOString(), // 1 day ago
    status: 'success',
    paymentMethod: 'OVO'
  }
];
