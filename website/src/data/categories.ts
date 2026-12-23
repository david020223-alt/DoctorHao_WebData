export type CategoryId = 'star-er' | 'star-injuries' | 'sports-injury' | 'weight-management' | 'training' | 'hyperbaric-oxygen';

export interface Category {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  path: string;
  /** design token 名稱，對應 CSS 變數 --cat-* */
  tone: 'teal' | 'amber' | 'green';
}

export const categories: Record<CategoryId, Category> = {
  'hyperbaric-oxygen': {
    id: 'hyperbaric-oxygen',
    name: '高壓氧治療',
    shortName: '高壓氧治療',
    description: '運動恢復、傷口修復、醫美相關治療、突發性聽力損失、腦傷與潛水減壓病的評估及治療觀念。',
    path: '/articles/hyperbaric-oxygen/',
    tone: 'teal',
  },
  'star-er': {
    id: 'star-er',
    name: '球星急診室',
    shortName: '球星急診室',
    description: '先看一分鐘短片，再用圖解看懂球場上的受傷動作、治療選擇與回場條件。',
    path: '/articles/star-er/',
    tone: 'teal',
  },
  'star-injuries': {
    id: 'star-injuries',
    name: '球星傷病',
    shortName: '球星傷病',
    description: '從球員案例讀懂運動醫學。依傷勢查找專欄，了解哪些症狀該就醫、哪些條件會影響復出。',
    path: '/articles/star-injuries/',
    tone: 'amber',
  },
  'sports-injury': {
    id: 'sports-injury',
    name: '運動傷害及疼痛',
    shortName: '運動傷害及疼痛',
    description: '肩、膝、腰背、足踝與肌腱問題，運動傷害的成因、評估與治療觀念。',
    path: '/articles/sports-injury/',
    tone: 'teal',
  },
  'weight-management': {
    id: 'weight-management',
    name: '體重控制及減重',
    shortName: '體重控制及減重',
    description: '醫療體重管理、瘦瘦針（腸泌素類藥物）常見問題、飲食與生活型態。',
    path: '/articles/weight-management/',
    tone: 'amber',
  },
  training: {
    id: 'training',
    name: '運動訓練',
    shortName: '運動訓練',
    description: '肌力訓練、動作要領、運動營養與補劑，讓訓練成為保養與治療的一部分。',
    path: '/articles/training/',
    tone: 'green',
  },
};

export const categoryList: Category[] = Object.values(categories);
