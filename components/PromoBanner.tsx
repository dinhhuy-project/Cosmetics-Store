import React from 'react';

const PromoBanner: React.FC = () => {
    return (
        <div className="relative w-full h-full overflow-hidden">
            <img 
                src="../assets/Images/tabs_2_slider_img_3.jpg"
                alt="Cosmetics Promotion"
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col items-end justify-end p-8 text-white text-right">
                <h2 className="text-4xl font-serif italic">Cosmetics</h2>
                <p className="text-xl font-light">Nature Products</p>
            </div>
        </div>
    );
};

export default PromoBanner;