import Ferrari250GTO from './images/ferrari_250_gto.jpg';
import BugattiAtlantic from './images/bugatti_type57sc_atlantic.jpg';
import Mercedes300SL from './images/mercedes_300sl.jpg';
import AstonDB4 from './images/aston_db4_gt_zagato.jpg';
import LamborghiniMiura from './images/lamborghini_miura_sv.jpg';

export interface CarData {
    img: string;
    title: string;
    description: string[];
}

const structures: CarData[] = [
    {
        img: Ferrari250GTO,
        title: "Ferrari 250 GTO", 
        description: [
            `Легендарный GT-автомобиль, созданный для гонок и ставший символом итальянского дизайна.`
        ],
    },   
    {
        img: BugattiAtlantic,
        title: "Bugatti Type 57SC Atlantic", 
        description: [
            `Уникальное купе с алюминиевым кузовом и культовым «гребнем» по всей длине автомобиля.`
        ]
    },
    {
        img: Mercedes300SL, 
        title: "Mercedes-Benz 300SL Gullwing", 
        description: [
            `Первый дорожный автомобиль с прямым впрыском и узнаваемыми дверями-«крыльями чайки».`
        ]
    },
    
    {
        img: AstonDB4,
        title: 'Aston Martin DB4 GT Zagato',
        description: [
            `Облегчённая гоночная версия классического DB4, созданная ателье Zagato.`
        ] 
    },
    {
        img: LamborghiniMiura,
        title: "Lamborghini Miura SV",  
        description: [
             `Финальная и самая совершенная модификация Miura, ставшая эталоном суперкаров 1970-х.`
        ]
    },
    {
        img: Ferrari250GTO,  
        title: "Ferrari 250 GTO",
        description: [
            `Один из самых ценных коллекционных автомобилей мира.`
        ]
    },
    
    
    {
        img: Ferrari250GTO,
        title: "Jaguar XKSS", 
        description: [
            `Лимитированная дорожная версия гоночного D-Type, созданная для клиентов, мечтавших о почти гоночной машине на каждый день.`
        ],
    },   
    
    {
        img: Ferrari250GTO,
        title: "Alfa Romeo 33 Stradale", 
        description: [
            `Один из самых красивых спорткаров 1960-х: среднемоторный V8, двери «крыло бабочки» и экстремально лёгкий гоночный кузов.`
        ]
    },
    
    {
        img: Ferrari250GTO, 
        title: "Maserati 250F", 
        description: [
            `Формульный болид 1950-х, на котором Фанхио и другие легенды побеждали в Гран-при.`
        ]
    },
    
    {
        img: Ferrari250GTO,
        title: 'Ferrari 250 GTO',
        description: [
            `Омологационная GT-модель начала 1960-х с лёгким кузовом Scaglietti и гоночной аэродинамикой.`
        ] 
    },
    
    {
        img: Ferrari250GTO,
        title: "Porsche 550 Spyder",  
        description: [
             `Компактный и лёгкий родстер с центральным мотором, прославившийся успехами в гонках.`
        ]
    },
    
    {
        img: BugattiAtlantic,
        title: "Bugatti Type 57SC Atlantic",  
        description: [
            `Разделённые панели кузова и длинный капот делают Atlantic скульптурой на колёсах.`
        ]
    },
    
    {
        img: Mercedes300SL,
        title: 'Mercedes-Benz 300SL Gullwing',
        description: [
            `Пространственная рама и механический впрыск Bosch задали новый стандарт для спорткаров.`  
        ] 
    },
   
    {
        img: LamborghiniMiura,
        title: 'Lamborghini Miura SV',
        description: [
            `Впервые объединила среднемоторную компоновку, выдающийся дизайн.`
        ]
    },
    
    {
        img: AstonDB4,
        title: 'Aston Martin DB4 GT Zagato',
        description: [
            `Лёгкая, быстрая и редкая версия DB4, подготовленная ателье Zagato.`
        ]
    },
];

export default structures;