import clsx from 'clsx';
import {Url} from 'next/dist/shared/lib/router/router';
import Link from 'next/link';
import {isExternalUrl} from '@/utils/helpers';

interface Props {
    className?: string;
    href?: Url | string | undefined;
    theme?: 'primary' | 'secondary' | 'black' | 'light';
    [key: string]: any;
}

const Button: React.FC<React.PropsWithChildren<Props>> = ({
    children,
    className,
    href,
    theme = 'primary',
    ...props
}) => {
    const Comp = href ? Link : 'button';
    const classes = clsx([
        'inline-block rounded-xs px-4 py-2 text-[13px] font-medium tracking-wider uppercase transition-colors sm:px-4 sm:py-2 sm:text-sm',
        className,
        {
            'bg-button-bg text-button-text hover:bg-button-bg-hover': theme === 'primary',
            'bg-secondary-button-bg text-secondary-button-text hover:bg-secondary-button-bg-hover':
                theme === 'secondary',
            'text-button-text bg-black hover:bg-black/80': theme === 'black',
            'bg-beige-50 hover:bg-beige-200 text-black': theme === 'light'
        }
    ]);

    if (isExternalUrl(href as string)) {
        return (
            <a
                className={classes}
                href={href as string}
                rel="noopener noreferrer"
                target="_blank"
                {...props}
            >
                {children}
            </a>
        );
    }

    return (
        <Comp className={classes} href={href as Url} {...props}>
            {children}
        </Comp>
    );
};

export default Button;
