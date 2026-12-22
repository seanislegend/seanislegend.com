import SiteHeader from '@/components/SiteHeader/Header';
import SiteMenuDynamic from '@/components/SiteMenu/DynamicMenu/index';

const SiteHeaderWrapper: React.FC = async () => (
    <SiteHeader>
        <SiteMenuDynamic />
    </SiteHeader>
);

export default SiteHeaderWrapper;
