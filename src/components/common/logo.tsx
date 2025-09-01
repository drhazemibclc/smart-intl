import Image from 'next/image';

import { APP_ROUTES } from '@/constants/app-routes';
import { Link } from '@/i18n/navigation';
import LogoImg from '@/public/static/images/logo.png';

const Logo = () => (
    <Link href={APP_ROUTES.HOME}>
        <Image
            alt='Logo'
            className='rounded-md'
            height={100}
            placeholder='blur'
            priority
            src={LogoImg}
            width={100}
        />
    </Link>
);

export default Logo;
