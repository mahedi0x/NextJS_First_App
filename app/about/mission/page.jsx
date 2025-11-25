import Button from '@/app/components/page';

import imgThumb from "../../../public/hq720.jpg"
import Image from 'next/image';



const Mission = () => {

    return (
        <div>
            <h3>This is Mission Page..</h3>

            <Image placeholder='blur' src={imgThumb} alt="Thumb image" quality={100}></Image>


            <Button></Button>

        </div>
    );
};

export default Mission;