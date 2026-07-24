import toast from 'react-hot-toast';
import { API } from 'src/network/API';
import { logoImageMap } from 'src/data/logoDesigns';

export const removeError = (err, property) => {
    // console.log("-=", { ...err, [property]: "" })
    return { ...err, [property]: "" }
}


export const validateEmail = (email) => {
    // Regular expression for basic email validation
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

export const CheckForHttpErrors = error => {
    const { response } = error

    console.log(error)

    if (!response) {
        toast.error('No response from server')

        return 'Server not responding'
    }

    switch (response.status) {
        case 401:
            response.data.message
                ? toast.error(response.data.message)
                : toast.error('Your session is expired, please login again')
            break
        case 440:
            response.data.message
                ? toast.error(response.data.message)
                : toast.error('Your session is expired, please login again')
            break
        default:
            return {
                message: response.data.message || 'No response from server',
                status: response.status,
                data: response.data
            }
    }
}

export const formattedDate = (dateString, format) => {
    const date = new Date(dateString)

    if (isNaN(date.getTime()) || !dateString) {
        return 'N/A'
    }

    const day = date.getDate()
    const month = date.getMonth() + 1 // Months are zero-based
    const year = date.getFullYear()
    const hours = date.getHours()
    const minutes = date.getMinutes()
    const seconds = date.getSeconds()
    const dayOfWeek = date.toLocaleDateString('en-US', { weekday: format?.includes('EEE') ? 'short' : undefined })
    const dayOfWeekInLong = date.toLocaleDateString('en-US', { weekday: format?.includes('EEEE') ? 'long' : undefined })
    const monthName = date.toLocaleDateString('en-US', { month: 'short' })
    const monthNameLong = date.toLocaleDateString('en-US', { month: 'long' })
    const period = hours >= 12 ? 'PM' : 'AM'

    const formattedTime = `${hours % 12 || 12}:${minutes.toString().padStart(2, '0')}:${seconds
        .toString()
        .padStart(2, '0')} ${period}`
    const formattedTimewithoutampm = `${hours.toString().padStart(2, '0')}:${minutes
        .toString()
        .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`

    const formattedTimeWithoutSecond = `${hours % 12 || 12}:${minutes.toString().padStart(2, '0')}`
    const formattedTimeWithoutSecondWithAMPM = `${hours % 12 || 12}:${minutes.toString().padStart(2, '0')}  ${period}`

    return format
        .replace('dd', day.toString().padStart(2, '0'))
        .replace('MMMM', monthNameLong)
        .replace('EEEE', dayOfWeekInLong)
        .replace('yyyy', year)
        .replace('EEE', dayOfWeek)
        .replace('MMM', monthName)
        .replace('MM', month.toString().padStart(2, '0'))
        .replace('hh:mm:x', formattedTimeWithoutSecond)
        .replace('hh:mm:z', formattedTimeWithoutSecondWithAMPM)
        .replace('hh:mm:ss:s', formattedTimewithoutampm)
        .replace('hh:mm:ss a', formattedTime)
}



// Turn a camelCase / snake_case / kebab-case field key into a readable label,
// e.g. "businessObjectives" -> "Business Objectives", "needCMS" -> "Need CMS".
// Used only as a fallback for keys that aren't in the form schema below.
const humanizeKey = (key) =>
    String(key)
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2') // camelCase boundary
        .replace(/[_-]+/g, ' ')                 // snake_case / kebab-case
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/\b\w/g, (c) => c.toUpperCase());

const toTitleCase = (str) =>
    String(str).toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

// Format a plain answer value (string / boolean / array) for display.
const formatValue = (val) => {
    if (val === null || val === undefined || val === '') return '—';
    if (typeof val === 'boolean') return val ? 'Yes' : 'No';
    if (Array.isArray(val)) return val.length ? val.join(', ') : '—';
    return String(val);
};

const isPlainObject = (x) => x && typeof x === 'object' && !Array.isArray(x);

const normalizeType = (t) => String(t || '').trim().toLowerCase();

// Per-form question schemas so the PDF reads like the actual questionnaire
// (real question text, in form order) instead of humanized field keys.
// Entry kinds:
//   default  -> value shown as-is (formatValue)
//   'bool'   -> boolean shown as Yes / No
//   'choice' -> boolean shown as its option label (entry.yes / entry.no), because
//               the underlying <Checkbox> stores a boolean but the meaningful
//               answer is the option's WORDING (e.g. "Open to best option...").
//   { section } -> renders a section heading rather than a field.
const FORM_SCHEMAS = {
    website: [
        { key: 'contactName', label: 'Contact Name' },
        { key: 'designation', label: 'Designation' },
        { key: 'companyName', label: 'Company Name' },
        { key: 'email', label: 'Email' },
        { key: 'phoneNumber', label: 'Phone Number' },
        { key: 'industry', label: 'Industry' },
        { section: 'Business Specifics' },
        { key: 'businessName', label: 'What is the Business Name?' },
        { key: 'hasLogo', label: 'Do you have a Logo?', kind: 'bool' },
        { key: 'principalPurpose', label: 'What is the Principal Purpose of the website?' },
        { key: 'targetAudience', label: 'Who is the Target Audience?' },
        { key: 'existingWebsiteUrl', label: 'Is there an existing website? If yes, please provide the URL' },
        { key: 'colorPreferences', label: 'Are there any website color preferences?' },
        { key: 'competitors', label: 'Please mention 3 top competitors' },
        { key: 'paymentMethods', label: 'What payment methods would you like to use?', kind: 'choice', yes: 'Credit Card', no: 'Paypal' },
        { key: 'needCMS', label: 'Do you need a CMS (Content Management System) to edit the content of the content pages like About us, Privacy policy, FAQ etc.?', kind: 'bool' },
        { key: 'needSLIntegration', label: 'SL Integration required?', kind: 'bool' },
        { key: 'platformPreference', label: 'Do you have any preferences for the platform / technology to be used for the website?', kind: 'choice', yes: 'Yes', no: 'Open to best option which suits my business' },
        { key: 'specificRequirements', label: 'Are there any specific requirements or preferences not mentioned above?' },
        { key: 'contentPages', label: 'Please list down content pages you will have on your website (Example: About Us, Privacy Policy, FAQs etc.)' },
        { section: 'Home Page Modules / Components' },
        { key: 'accountLogin', label: 'Account Login', kind: 'bool' },
        { key: 'contactInformation', label: 'Contact Information', kind: 'bool' },
        { key: 'bannerSlider', label: 'Banner / Slider', kind: 'bool' },
        { key: 'contentArea', label: 'Content Area', kind: 'bool' },
        { key: 'newsEventsWidget', label: 'News and Events Widget', kind: 'bool' },
        { key: 'siteSearch', label: 'Site Search', kind: 'bool' },
        { key: 'requestForInformationForm', label: 'Request For Information Form', kind: 'bool' },
        { key: 'blogFeed', label: 'Blog Feed', kind: 'bool' },
        { key: 'featuredProducts', label: 'Featured Products', kind: 'bool' },
        { key: 'videoGallery', label: 'Video Gallery', kind: 'bool' },
        { key: 'newsletterSubscription', label: 'Newsletter Subscription Option', kind: 'bool' },
        { key: 'shoppingCartWidget', label: 'Shopping Cart Widget', kind: 'bool' },
        { key: 'socialMediaIcons', label: 'Social Media Icons', kind: 'bool' },
        { key: 'twitterFeeds', label: 'Twitter Feeds', kind: 'bool' },
        { key: 'facebookFeeds', label: 'Facebook Feeds', kind: 'bool' },
        { key: 'externalAPI', label: 'Any External API required?', kind: 'bool' },
        { section: 'Requirements & Timeline' },
        { key: 'detailedFunctionalRequirements', label: 'Detailed Functional Requirements (please mention the detailed functional requirements of the application)' },
        { key: 'adminFunctionalRequirements', label: 'Administration area Detailed Functional Requirements (please mention detailed functional requirements of the Admin module)' },
        { key: 'completionDeadline', label: 'Is there a specific deadline you have for the completion of the website?' },
        { key: 'otherSuggestions', label: 'Do you have any other suggestion, idea or requirements for the website?' },
        { key: 'agreementEmail', label: 'Scope of Work Agreement — Email' },
    ],
    'social media': [
        { key: 'businessOverview', label: 'Can you provide an overview of your business and brand?' },
        { key: 'sellingPoints', label: 'What are your unique selling points and brand values?' },
        { key: 'targetAudience', label: 'Who is your target audience on social media?' },
        { key: 'demographics', label: 'Are there specific demographics or interests you want to reach?' },
        { key: 'socialMediaPlatforms', label: 'Which social media platforms are you currently active on?' },
        { key: 'socialMediaPresence', label: 'How would you describe the current state of your social media presence?' },
        { key: 'marketingGoals', label: 'What goals do you want to achieve through social media marketing?' },
        { key: 'engagementGoals', label: 'Are you looking to increase brand awareness, drive website traffic, generate leads, or enhance customer engagement?' },
        { key: 'competitors', label: 'Who are your main competitors on social media?' },
        { key: 'admiredCompetitors', label: 'Are there specific competitors whose social media strategies you admire or want to emulate?' },
        { key: 'contentResonance', label: 'What type of content resonates with your target audience?' },
        { key: 'contentCreation', label: 'Do you have existing content that can be repurposed, or is there a need for new content creation?' },
        { key: 'platformPreference', label: 'Do you have a preference for specific social media platforms (e.g., Facebook, Instagram, Twitter, LinkedIn)?' },
        { key: 'activePlatforms', label: 'Are there platforms where you think your target audience is most active?' },
        { key: 'measureSuccess', label: 'How do you currently measure success on social media?' },
        { key: 'importantKPIs', label: 'Are there specific metrics or key performance indicators (KPIs) that are important to you?' },
        { key: 'audienceEngagement', label: 'How do you plan to engage with your audience on social media?' },
        { key: 'responseStrategy', label: 'What is your strategy for responding to comments, messages, and mentions?' },
    ],
    seo: [
        { key: 'businessObjectives', label: 'What are your primary business objectives, and how do you see SEO contributing to them?' },
        { key: 'specificProducts', label: 'Are there specific products, services, or target markets you want to focus on?' },
        { key: 'keywords', label: 'Have you identified specific keywords or phrases that you want to target in search engine rankings?' },
        { key: 'competitors', label: 'Who are your main competitors, and what keywords are they ranking for?' },
        { key: 'localSEO', label: 'Do you have a local business that needs local SEO optimization?' },
        { key: 'geographicAreas', label: 'Are there specific geographic areas or locations you want to target?' },
        { key: 'conversionSuccess', label: 'How do you measure success in terms of conversions?' },
        { key: 'kpis', label: 'What key performance indicators (KPIs) are important for you to track?' },
    ],
    'content writing': [
        { key: 'companyName', label: 'Company Name' },
        { key: 'contactEmail', label: 'Contact Email' },
        { key: 'contactPhoneNumber', label: 'Contact Phone Number' },
        { key: 'originHistory', label: 'What is the origin, history, timeline, chronology, achievements, and future plans of your company?' },
        { key: 'industry', label: 'What is the industry that your business caters to?' },
        { key: 'primaryGoal', label: 'What is the primary goal of your website? (e.g., showcase products, provide information, generate leads, sell services, etc.)' },
        { key: 'reason', label: 'What is the reason behind what you do; Heritage? Necessity? Passion?' },
        { key: 'description', label: 'Short description of your business in your own words?' },
        { key: 'competitors', label: 'List three or more of your top competitors?' },
        { key: 'keyFeatures', label: 'Are there any key features or benefits you would like to highlight?' },
        { key: 'differentiation', label: 'What sets your company apart from your competitors?' },
        { key: 'keywords', label: 'Are there any specific keywords or phrases that are important for your industry? (These help with search engine optimization)' },
        { key: 'missionStatement', label: 'What is your mission statement?' },
        { key: 'taglines', label: 'Do you have any existing/preferred taglines and/or slogans that you would like us to use?' },
        { section: 'Policy Questions' },
        { key: 'useCookies', label: 'Do you use cookies?' },
        { key: 'accountCreation', label: 'Will there be an account creation option for your users?' },
        { key: 'paymentMethods', label: 'What payment methods would you be using?' },
        { key: 'saveCreditCardInfo', label: 'Would you save credit card information of your users?' },
        { key: 'ageLimitation', label: 'Is there an age limitation on your products?' },
        { key: 'refundRequirements', label: 'What are your refund requirements?' },
        { key: 'shippingPolicy', label: 'What is your shipping policy?' },
        { key: 'deliveryCharges', label: 'What are the delivery charges?' },
        { key: 'refundPolicyDays', label: 'In how many days will the refund policy be applicable?' },
    ],
    'logo form': [
        { key: 'contactName', label: 'Contact Name' },
        { key: 'jobTitle', label: 'Job Title' },
        { key: 'companyName', label: 'Company Name' },
        { key: 'email', label: 'Email' },
        { key: 'phoneNumber', label: 'Phone Number' },
        { key: 'webAddress', label: 'Web Address' },
        { key: 'wording', label: 'Exact wording to be used on the logo' },
        { key: 'meaning', label: 'Do the words in your Company name have a specific meaning?' },
        { key: 'slogan', label: 'Slogan / motto if you want to include' },
        { key: 'objectsImages', label: 'Objects or images you want to include' },
        { key: 'description', label: 'Short description of product / service / organization' },
        { key: 'competitors', label: 'Competitors and similar business' },
        { key: 'logosLike', label: 'Logos you like and why?' },
        { key: 'logosDislike', label: 'Logos you dislike and why?' },
        { key: 'dos', label: "Do's" },
        { key: 'donts', label: "Dont's" },
        { key: 'additionalInfo', label: 'Any other information you consider important to mention' },
        { section: 'Contact Details' },
        { key: 'name', label: 'Name' },
        { key: 'personalEmail', label: 'Email' },
        { key: 'designation', label: 'Designation' },
        { key: 'personalPhone', label: 'Phone' },
        { key: 'companyAddress', label: 'Company Address' },
        { key: 'companyPhone', label: 'Company Phone' },
    ],
};

// Keys handled specially / intentionally omitted from the generic field list.
const SPECIAL_KEYS = new Set(['selectedLogos', 'file']);

// Resolve the display value for a schema entry, mapping checkbox booleans to
// their option wording where relevant.
const formatEntryValue = (entry, val) => {
    if (entry.kind === 'bool') return val === true ? 'Yes' : val === false ? 'No' : '—';
    if (entry.kind === 'choice') return val === true ? entry.yes : val === false ? entry.no : '—';
    return formatValue(val);
};

// Build a compact, fixed-width (A4) printable node from ONLY the submitted form
// data. Capturing this instead of the whole website is what keeps the PDF a few
// hundred KB instead of tens of MB, and lets it flow onto proper A4 pages.
const buildBriefNode = (additionalData, type) => {
    const { name, email, formData = {}, userImage } = additionalData || {};
    const schema = FORM_SCHEMAS[normalizeType(type)];

    const container = document.createElement('div');
    // 794px ≈ A4 width at 96dpi. Rendered off-screen so the user never sees it.
    // position:absolute (not fixed) lets a tall node define its full height in the
    // document flow, which html2canvas captures reliably.
    container.style.cssText = [
        'position:absolute', 'top:0', 'left:-10000px', 'z-index:-1',
        'width:794px', 'box-sizing:border-box', 'padding:40px',
        'background:#ffffff', 'color:#111111',
        'font-family:Arial, Helvetica, sans-serif', 'font-size:13px', 'line-height:1.5',
    ].join(';');

    const title = document.createElement('h1');
    title.textContent = `${String(type || '').trim()} Brief`.trim();
    title.style.cssText = 'font-size:22px;margin:0 0 4px;color:#5b2be0;';
    container.appendChild(title);

    const meta = document.createElement('div');
    meta.style.cssText = 'font-size:12px;color:#555;margin:0 0 20px;padding-bottom:12px;border-bottom:1px solid #dddddd;';
    meta.textContent = [name && `Name: ${name}`, email && `Email: ${email}`].filter(Boolean).join('   •   ');
    container.appendChild(meta);

    const addSection = (text) => {
        const h = document.createElement('div');
        h.style.cssText = 'font-weight:700;font-size:15px;margin:22px 0 10px;color:#5b2be0;border-top:1px solid #eeeeee;padding-top:14px;';
        h.textContent = text;
        container.appendChild(h);
    };

    const addRow = (label, value, indentPx = 0) => {
        const row = document.createElement('div');
        row.style.cssText = `margin:0 0 12px ${indentPx}px;`;
        const l = document.createElement('div');
        l.style.cssText = 'font-weight:700;color:#222222;margin-bottom:2px;';
        l.textContent = label;
        const v = document.createElement('div');
        // pre-wrap preserves the user's line breaks; textContent avoids any HTML injection.
        v.style.cssText = 'white-space:pre-wrap;color:#333333;';
        v.textContent = value;
        row.appendChild(l);
        row.appendChild(v);
        container.appendChild(row);
    };

    if (schema) {
        const rendered = new Set();
        schema.forEach((entry) => {
            if (entry.section) { addSection(entry.section); return; }
            rendered.add(entry.key);
            if (entry.key in formData) addRow(entry.label, formatEntryValue(entry, formData[entry.key]));
        });
        // Future-proofing: surface any formData key the schema doesn't know about.
        Object.entries(formData).forEach(([key, val]) => {
            if (rendered.has(key) || SPECIAL_KEYS.has(key) || isPlainObject(val)) return;
            addRow(humanizeKey(key), formatValue(val));
        });
    } else {
        // Unknown form type: fall back to humanized key/value rendering.
        Object.entries(formData).forEach(([key, val]) => {
            if (SPECIAL_KEYS.has(key) || isPlainObject(val)) return;
            addRow(humanizeKey(key), formatValue(val));
        });
    }

    // Logo form: show ONLY the selected designs as image thumbnails, grouped by
    // category (falls back to a text caption if an image can't be resolved).
    const selectedLogos = formData.selectedLogos;
    if (isPlainObject(selectedLogos)) {
        const chosen = Object.entries(selectedLogos)
            .filter(([, items]) => Array.isArray(items) && items.length > 0);
        if (chosen.length) {
            addSection('Which designs do you like?');
            chosen.forEach(([category, items]) => {
                const heading = document.createElement('div');
                heading.style.cssText = 'font-weight:700;color:#222222;margin:14px 0 8px;';
                heading.textContent = toTitleCase(category);
                container.appendChild(heading);

                const gallery = document.createElement('div');
                gallery.style.cssText = 'display:flex;flex-wrap:wrap;gap:14px;margin-bottom:6px;';
                items.forEach((itemText) => {
                    const card = document.createElement('div');
                    card.style.cssText = 'width:110px;text-align:center;';

                    const src = logoImageMap[category] && logoImageMap[category][itemText];
                    if (src) {
                        const img = document.createElement('img');
                        img.src = src;
                        img.alt = itemText;
                        img.style.cssText = 'width:110px;height:90px;object-fit:contain;border:1px solid #e0e0e0;border-radius:6px;padding:6px;background:#ffffff;';
                        card.appendChild(img);
                    }

                    const caption = document.createElement('div');
                    caption.style.cssText = 'font-size:12px;color:#333333;margin-top:4px;';
                    caption.textContent = itemText;
                    card.appendChild(caption);

                    gallery.appendChild(card);
                });
                container.appendChild(gallery);
            });
        }
    }

    if (userImage) addRow('Uploaded Logo File', String(userImage));

    return container;
};

// Resolve once every <img> in the node has loaded (or errored), so html2canvas
// captures the thumbnails rather than blank boxes. Capped so a broken image can
// never hang form submission.
const waitForImages = (node, timeoutMs = 8000) => {
    const imgs = Array.from(node.querySelectorAll('img'));
    if (!imgs.length) return Promise.resolve();
    const loaded = imgs.map((img) =>
        img.complete && img.naturalWidth > 0
            ? Promise.resolve()
            : new Promise((res) => { img.onload = res; img.onerror = res; })
    );
    return Promise.race([
        Promise.all(loaded),
        new Promise((res) => setTimeout(res, timeoutMs)),
    ]);
};

export const generateAndSendPDF = async (additionalData, type) => {
    // Load the heavy PDF libraries on demand so they stay OUT of the initial
    // bundle — they're only needed when a form is actually submitted.
    const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf'),
    ]);
    return new Promise((resolve, reject) => {
        // Render a compact brief node off-screen and capture ONLY that, instead of
        // screenshotting the entire website page (the old cause of 50–100MB PDFs).
        const briefNode = buildBriefNode(additionalData, type);
        document.body.appendChild(briefNode);
        const cleanup = () => { if (briefNode.parentNode) briefNode.parentNode.removeChild(briefNode); };

        // Wait for logo thumbnails to load before capturing, otherwise they'd be blank.
        waitForImages(briefNode).then(() => html2canvas(briefNode, {
            scale: 2, // crisp text; the node is small so this stays cheap
            useCORS: true,
            imageTimeout: 15000,
            backgroundColor: '#ffffff',
        })).then(async canvas => {
            cleanup();
            // JPEG (lossy) instead of PNG (lossless) shrinks a text screenshot ~10-20x.
            // 0.7 quality is visually indistinguishable for text; drop lower if needed.
            const imgData = canvas.toDataURL('image/jpeg', 0.7);
            // compress: true enables PDF stream (deflate) compression on top of JPEG.
            const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4', compress: true });
            const imgWidth = 595.28;
            const pageHeight = 841.89;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            let heightLeft = imgHeight;
            let position = 0;

            // Explicit alias so the same tall image is stored ONCE and referenced on
            // every page, instead of a fresh copy per page.
            const imgAlias = 'doc';
            pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, imgAlias);
            heightLeft -= pageHeight;

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, imgAlias);
                heightLeft -= pageHeight;
            }

            const pdfBlob = pdf.output('blob');

            const formDataToSend = new FormData();
            formDataToSend.append('file', pdfBlob, 'generated-document.pdf');

            try {
                const uploadResponse = await API.uploadFile(formDataToSend);
                const data = additionalData?.userImage ? {
                    type,
                    username: additionalData?.name,
                    email: additionalData?.email,
                    formData: additionalData?.formData,
                    formImage: uploadResponse.data,
                    userImage: additionalData?.userImage,
                } :
                    {
                        type,
                        username: additionalData?.name,
                        email: additionalData?.email,
                        formData: additionalData?.formData,
                        formImage: uploadResponse.data
                    }
                const briefFormResponse = await API.breifForm(data);
                toast.success("Form Submitted");
                resolve(true); // Resolve the Promise with true upon successful submission
            } catch (error) {
                // Pass the actual message as the toast content (2nd arg is options, not text).
                toast.error(error?.message || 'Something went wrong while submitting. Please try again.');
                reject(false); // Reject the Promise with false if an error occurs
            }
        }).catch(error => {
            cleanup();
            toast.error(error?.message || 'Could not generate the document. Please try again.');
            reject(false); // Reject the Promise with false if an error occurs during PDF generation
        });
    });
};



// const data = additionalData?.userImage ? {
//     type,
//     username: additionalData?.name,
//     email: additionalData?.email,
//     formData: additionalData?.formData,
//     image: uploadResponse.filename,
//     userImage: additionalData?.userImage,
// } :
//     {
//         type,
//         username: additionalData?.name,
//         email: additionalData?.email,
//         formData: additionalData?.formData,
//         image: uploadResponse.filename
//     }