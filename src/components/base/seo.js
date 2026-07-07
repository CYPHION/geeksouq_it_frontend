import { Helmet } from "react-helmet-async";

export const SITE_URL = "https://geeksouq.com";
export const SITE_NAME = "GeekSouq";

const DEFAULT_TITLE = "GeekSouq | Web Development & Digital Marketing Agency";
const DEFAULT_DESCRIPTION = "GeekSouq is a software agency offering web development, mobile apps, SEO, social media marketing, logo design and content writing services.";
const DEFAULT_IMAGE = `${SITE_URL}/logo512.png`;

const Seo = ({ title, description = DEFAULT_DESCRIPTION, path = "/", image = DEFAULT_IMAGE, noIndex = false }) => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
    const url = `${SITE_URL}${path}`;

    return (
        <Helmet>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={url} />
            {noIndex && <meta name="robots" content="noindex, nofollow" />}
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:image" content={image} />
            <meta name="twitter:card" content="summary" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
        </Helmet>
    );
};

export default Seo;
