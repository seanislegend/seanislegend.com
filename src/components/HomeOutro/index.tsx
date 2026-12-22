import Button from '@/components/Button';
import ButtonList from '@/components/Button/List';
import {BASE_TEXT_CLASS} from '@/components/Markdown';
import AllTagsList from '@/components/SiteMenu/AllTagsList';
import Container from '@/components/UI/Container';
import {Heading2} from '@/components/UI/Headings';
import TitleTextGrid from '@/components/UI/TitleTextGrid';
import {fetchAllTags} from '@/utils/contentful';
import {getExternalUrl} from '@/utils/helpers';

interface Props {
    ctas: {label: string; url: string}[];
}

const HomeOutro = async ({ctas}: Props) => {
    const tags = await fetchAllTags();

    return (
        <Container>
            <TitleTextGrid
                className="pt-16 pb-12 sm:pt-20 xl:pt-28 xl:pb-16"
                data-testid="home-outro"
                heading={<Heading2>Got a pub, brewery or beer to shoot?</Heading2>}
            >
                {ctas.length > 0 && (
                    <ButtonList className="print:hidden">
                        {ctas.map((cta, index) => (
                            <Button
                                key={cta.label}
                                href={getExternalUrl(cta.url)}
                                theme={index === 0 ? 'primary' : 'secondary'}
                            >
                                {cta.label}
                            </Button>
                        ))}
                    </ButtonList>
                )}
                {tags && tags.length > 0 && (
                    <div className="mt-10 space-y-2">
                        <p className={BASE_TEXT_CLASS}>Or browse by category:</p>
                        <AllTagsList items={tags} />
                    </div>
                )}
            </TitleTextGrid>
        </Container>
    );
};

export default HomeOutro;
