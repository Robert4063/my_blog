export const albumTitle = '相册'

export const foodPhotos = [
  { id: 'char-siu-rice', alt: '阳光下的叉烧饭', width: 1440, height: 960 },
  { id: 'hotpot', alt: '从滚开的火锅里夹起一片肉', width: 720, height: 1080 },
  { id: 'mixed-rice', alt: '拌饭上铺着煎蛋、玉米和青菜' },
  { id: 'red-noodles', alt: '红汤里的面条、丸子和豆腐' },
  { id: 'greens', alt: '一双筷子伸向刚上桌的青菜' },
  { id: 'sliced-meat', alt: '白盘上叠放的薄肉片和一枝绿叶' },
  { id: 'clay-pot-close', alt: '从桌边看砂锅里的葱段、蒜瓣和红椒' },
  { id: 'chicken-feet', alt: '青红辣椒炒鸡爪' },
  { id: 'chili-stir-fry', alt: '红椒小炒肉和桌边的小瓷壶' },
  { id: 'bok-choy', alt: '条纹碗里的蒜蓉青菜' },
  { id: 'garlic-stir-fry', alt: '蒜片和青红椒炒肉' },
  { id: 'clay-pot', alt: '从上方看盛着带骨肉和辣椒的砂锅' },
  { id: 'beans', alt: '撒着葱花的黄豆和肉块' },
  { id: 'chili-close', alt: '红椒圈和香菜点缀的小炒肉特写' },
  { id: 'fries', alt: '蘸着番茄酱的薯条' },
  { id: 'chicken-and-fries', alt: '托盘里的炸鸡、烤翅和薯条' },
  { id: 'seasoned-fries', alt: '纸盒里的肉松海苔薯条和蘸酱' }
].map(({ id, alt, width = 840, height = 560 }) => ({
  alt,
  width,
  height,
  thumbnail: `/images/food/thumbs/${id}.webp`,
  src: `/images/food/${id}.webp`
}))
