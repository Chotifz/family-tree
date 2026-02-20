export interface FamilyMember {
  id: string;
  name: string;
  spouse?: string;
  photo?: string;
  children?: FamilyMember[];
  generation: number;
}

export const familyData: FamilyMember = {
  id: 'kasid',
  name: 'Kasid bin Talam',
  spouse: 'Sugri binti Surya',
  photo: '/images/default-avatar.svg',
  generation: 0,
  children: [
    {
      id: 'tukiroh',
      name: 'Tukiroh',
      spouse: 'Gunung',
      photo: '/images/default-avatar.svg',
      generation: 1,
      children: [
        {
          id: 'rohmadi',
          name: 'Rohmadi',
          spouse: 'Endang',
          photo: '/images/default-avatar.svg',
          generation: 2,
          children: [
            { id: 'arif', name: 'Arif', photo: '/images/default-avatar.svg', generation: 3 },
            { id: 'umna', name: 'Umna', photo: '/images/default-avatar.svg', generation: 3 }
          ]
        },
        {
          id: 'budi',
          name: 'Budi',
          spouse: 'Rani',
          photo: '/images/default-avatar.svg',
          generation: 2,
          children: [
            { id: 'fajar', name: 'Fajar', photo: '/images/default-avatar.svg', generation: 3 },
            { id: 'bilqis', name: 'Bilqis', photo: '/images/default-avatar.svg', generation: 3 }
          ]
        },
        { id: 'teguh', name: 'Teguh', photo: '/images/default-avatar.svg', generation: 2 },
        { id: 'widadi', name: 'Widadi P', photo: '/images/default-avatar.svg', generation: 2 }
      ]
    },
    {
      id: 'suremi',
      name: 'Suremi',
      spouse: 'Rasdi',
      photo: '/images/default-avatar.svg',
      generation: 1,
      children: [
        {
          id: 'suprihati',
          name: 'Suprihati',
          spouse: 'Darojat',
          photo: '/images/default-avatar.svg',
          generation: 2,
          children: [
            { id: 'roi', name: "Ro'i", photo: '/images/default-avatar.svg', generation: 3 },
            { id: 'ridho', name: 'Ridho', photo: '/images/default-avatar.svg', generation: 3 },
            { id: 'revana', name: 'Revana', photo: '/images/default-avatar.svg', generation: 3 },
            { id: 'rafa', name: 'Rafa', photo: '/images/default-avatar.svg', generation: 3 },
            { id: 'ragil', name: 'Ragil', photo: '/images/default-avatar.svg', generation: 3 },
            { id: 'putri', name: 'Putri', photo: '/images/default-avatar.svg', generation: 3 }
          ]
        },
        {
          id: 'nur',
          name: 'Nur',
          spouse: 'Zainal',
          photo: '/images/default-avatar.svg',
          generation: 2,
          children: [
            { id: 'nia', name: 'Nia', photo: '/images/default-avatar.svg', generation: 3 },
            { id: 'silvi', name: 'Silvi', photo: '/images/default-avatar.svg', generation: 3 }
          ]
        },
        { id: 'erwanto', name: 'Erwanto', photo: '/images/default-avatar.svg', generation: 2 },
        { id: 'lukman', name: 'M Lukman P', photo: '/images/default-avatar.svg', generation: 2 },
        { id: 'safari', name: 'M Safari', photo: '/images/default-avatar.svg', generation: 2 }
      ]
    },
    {
      id: 'turaseh',
      name: 'Turaseh',
      spouse: 'Mashari',
      photo: '/images/default-avatar.svg',
      generation: 1,
      children: [
        {
          id: 'ahmadi',
          name: 'Ahmadi Murdianto',
          spouse: 'Tari',
          photo: '/images/default-avatar.svg',
          generation: 2
        },
        { id: 'khotif', name: 'H Khotif', photo: '/images/default-avatar.svg', generation: 2 },
        { id: 'alfi', name: 'Alfi Khotifah', photo: '/images/default-avatar.svg', generation: 2 }
      ]
    },
    {
      id: 'hadi',
      name: 'Hadi Tolani',
      spouse: 'Ida',
      photo: '/images/default-avatar.svg',
      generation: 1,
      children: [
        {
          id: 'dayah',
          name: 'Dayah',
          spouse: 'Yaqub',
          photo: '/images/default-avatar.svg',
          generation: 2
        },
        { id: 'rosyid', name: 'Rosyid', photo: '/images/default-avatar.svg', generation: 2 },
        { id: 'zahroh', name: 'Zahroh', photo: '/images/default-avatar.svg', generation: 2 }
      ]
    },
    {
      id: 'warningsih',
      name: 'Warningsih',
      spouse: 'Z Kadri',
      photo: '/images/default-avatar.svg',
      generation: 1,
      children: [
        {
          id: 'menik',
          name: 'Menik',
          spouse: 'Katijan',
          photo: '/images/default-avatar.svg',
          generation: 2,
          children: [
            { id: 'fian', name: 'Fian', photo: '/images/default-avatar.svg', generation: 3 },
            { id: 'hanum', name: 'Hanum', photo: '/images/default-avatar.svg', generation: 3 }
          ]
        },
        {
          id: 'rizki',
          name: 'Rizki',
          spouse: 'Yadi',
          photo: '/images/default-avatar.svg',
          generation: 2,
          children: [
            { id: 'fadil', name: 'Fadil', photo: '/images/default-avatar.svg', generation: 3 },
            { id: 'fadli', name: 'Fadli', photo: '/images/default-avatar.svg', generation: 3 }
          ]
        },
        {
          id: 'agung',
          name: 'Agung K',
          spouse: 'Devi',
          photo: '/images/default-avatar.svg',
          generation: 2
        },
        { id: 'nasir', name: 'M Nasir', photo: '/images/default-avatar.svg', generation: 2 }
      ]
    },
    {
      id: 'surinto',
      name: 'Surinto',
      spouse: 'Wiji',
      photo: '/images/default-avatar.svg',
      generation: 1,
      children: [
        { id: 'sanah', name: 'Sanah', photo: '/images/default-avatar.svg', generation: 2 },
        { id: 'duwi', name: 'Duwi', photo: '/images/default-avatar.svg', generation: 2 }
      ]
    },
    {
      id: 'sumiati',
      name: 'Sumiati',
      spouse: 'Mukhlisin',
      photo: '/images/default-avatar.svg',
      generation: 1,
      children: [
        { id: 'rozikin', name: 'Rozikin', photo: '/images/default-avatar.svg', generation: 2 },
        { id: 'selvi', name: 'Selvi', photo: '/images/default-avatar.svg', generation: 2 },
        { id: 'muhyidin', name: 'Muhyidin', photo: '/images/default-avatar.svg', generation: 2 }
      ]
    },
    {
      id: 'sisnoto',
      name: 'Sisnoto',
      spouse: 'Nur Imamah',
      photo: '/images/default-avatar.svg',
      generation: 1,
      children: [
        { id: 'faiz', name: 'Faiz', photo: '/images/default-avatar.svg', generation: 2 },
        { id: 'furqon', name: 'Furqon', photo: '/images/default-avatar.svg', generation: 2 }
      ]
    }
  ]
};
