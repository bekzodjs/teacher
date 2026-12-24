/** Uch tildagi matn. Tarjimasi yozilmagan til o'zbekcha chiqadi. */
export const t = (uz: string, ru = '', en = '') => ({ uz, ru, en });

export const drive = (id: string) =>
  `https://drive.google.com/file/d/${id}/view`;

/** Fanlar, natijalar va sertifikatlar bo'limlari shu hujjatni ochadi. */
export const SAT_LINK = drive('1CRuAbJYd1qzrQ1I6cQwknJiDNoxgtJlj');
