import ReactMarkdown from 'react-markdown';
import clsx from 'clsx';
import {Heading3} from '@/components/UI/Headings';

interface Props {
    allowLinks?: boolean;
    children: string;
    className?: string;
}

export const BASE_TEXT_CLASS =
    'dark:prose-invert prose-p:tracking-[.0185rem] md:prose-p:text-base md:prose-p:leading-normal 2xl:prose-p:text-[17px] text-[15px] prose-blockquote:text-lg @2xl:prose-blockquote:text-xl';

const MarkdownLink = (props: any) => (
    <a
        {...props}
        className="text-link-text underline underline-offset-2 transition-all duration-300 ease-in-out hover:decoration-2 sm:underline-offset-4 print:no-underline"
    >
        {props.children}
    </a>
);

const getNodeText = (node: any): string =>
    node?.type === 'text' ? node.value : (node?.children ?? []).map(getNodeText).join('');

const Markdown: React.FC<Props> = ({allowLinks = true, children, className = ''}: Props) => (
    <div className={clsx([BASE_TEXT_CLASS, 'space-y-6', className])}>
        <ReactMarkdown
            components={{
                a: ({...props}) => {
                    if (!allowLinks) {
                        return <span {...props} />;
                    }
                    return <MarkdownLink {...props} />;
                },
                ul: ({...props}) => (
                    <ul {...props} className="list-inside pl-4 text-base 2xl:text-[17px]" />
                ),
                h3: ({...props}) => <Heading3 {...props} />,
                li: ({...props}) => <li {...props} className="list-disc" />,
                blockquote: ({...props}) => {
                    // quotes are written in contentful as "quote" or "quote | author"
                    const parts = getNodeText(props.node).split('|');
                    const author = parts.length > 1 ? parts.pop()?.trim() : null;
                    const quote = parts.join('|').trim();
                    if (!quote) return null;

                    return (
                        <figure className="border-accent border-l-4 py-4 pl-8">
                            <blockquote>
                                <p className="text-xl/snug! text-pretty italic lg:text-2xl/snug! xl:text-3xl/snug!">
                                    &ldquo;{quote}&rdquo;
                                </p>
                            </blockquote>
                            {author && <figcaption className="mt-4">&mdash; {author}</figcaption>}
                        </figure>
                    );
                }
            }}
        >
            {children}
        </ReactMarkdown>
    </div>
);

export default Markdown;
