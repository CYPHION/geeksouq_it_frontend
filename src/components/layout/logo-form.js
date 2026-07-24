import 'src/scss/layout/logoForm.scss'
import InputField from "../base/inputField"
import Seo from '../base/seo'
import TextArea from '../base/textArea'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { API } from 'src/network/API'
import { generateAndSendPDF, validateEmail } from 'src/utils/functions'
import { logoDesignData as data } from 'src/data/logoDesigns'

export const LogoFrom = () => {
    const [selectedLogos, setSelectedLogos] = useState({});
    const [image, setImage] = useState(null);
    const [formData, setFormData] = useState({
        contactName: '',
        jobTitle: '',
        companyName: '',
        email: '',
        phoneNumber: '',
        webAddress: '',
        wording: '',
        meaning: '',
        slogan: '',
        objectsImages: '',
        description: '',
        competitors: '',
        logosLike: '',
        logosDislike: '',
        dos: '',
        donts: '',
        additionalInfo: '',
        name: '',
        personalEmail: '',
        designation: '',
        personalPhone: '',
        companyAddress: '',
        companyPhone: '',
        file: null
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false)

    const handleCheckboxChange = (category, itemText, isChecked) => {
        setSelectedLogos(prev => {
            const updatedCategory = prev[category] ? [...prev[category]] : [];
            if (isChecked) {
                // Add the item if the checkbox is checked and it's not already in the array
                if (!updatedCategory.includes(itemText)) {
                    updatedCategory.push(itemText);
                }
            } else {
                // Remove the item if the checkbox is unchecked
                const index = updatedCategory.indexOf(itemText);
                if (index > -1) {
                    updatedCategory.splice(index, 1);
                }
            }
            return { ...prev, [category]: updatedCategory };
        });
    };

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImageChange = async (e) => {
        const file = e.target.files[0]; // Get the first file from the file input
        if (file) {
            const uploaded = new FormData();
            uploaded.append('file', file);
            await API.uploadFile(uploaded)
                .then(res => {
                    toast.success(`${file?.name} uploaded successfully`)
                    setImage(res?.data)
                })
                .catch(err => toast.error(err?.message))
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        let newErrors = {}
        if (!formData.contactName) newErrors.contactName = "Contact Name is required"
        if (!formData.jobTitle) newErrors.jobTitle = "Job Title is required"
        if (!formData.email) newErrors.email = "Email is required"
        else if (!validateEmail(formData.email)) newErrors.email = "Enter a valid email address"
        if (!formData.phoneNumber) newErrors.phoneNumber = 'Contact Phone Number is required.';

        // Validation failed: surface errors and keep the button enabled so the
        // user can fix the fields and retry. Loading is only started once we
        // actually begin the async submit below.
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            toast.error("Please fill the required fields");
            return
        }

        setErrors({})
        setLoading(true)
        try {
            const extendedData = { ...formData, selectedLogos }
            const data = { name: extendedData.name, email: extendedData.email, formData: extendedData, userImage: image }
            const isSubmitted = await generateAndSendPDF(data, "Logo form")
            if (isSubmitted) {
                handleReset();
            }
        } catch (err) {
            toast.error("Submission failed. Please try again.")
        } finally {
            // Always re-enable the button, whether the submit succeeded or errored.
            setLoading(false)
        }
    };

    const handleReset = () => {
        setFormData({
            contactName: '',
            jobTitle: '',
            companyName: '',
            email: '',
            phoneNumber: '',
            webAddress: '',
            wording: '',
            meaning: '',
            slogan: '',
            objectsImages: '',
            description: '',
            competitors: '',
            logosLike: '',
            logosDislike: '',
            dos: '',
            donts: '',
            additionalInfo: '',
            name: '',
            personalEmail: '',
            designation: '',
            personalPhone: '',
            companyAddress: '',
            companyPhone: '',
            file: null
        })

        setImage('')
        setSelectedLogos({})
    }


    return (
        <div className='form'>
            <Seo
                title="Logo Design Questionnaire"
                path="/logo-form"
                description="Tell us about your brand — fill out GeekSouq's logo design questionnaire and we'll create a logo that tells your story."
            />
            <div className='form-info'>
                <h1 className='heading'>Logo Design Questionnaire</h1>
                <p className='text'>Tell us about your brand, and we'll create a logo that tells your story</p>
            </div>
            <div className="detail1">
                <div className="div1">
                    <InputField label={"Contact Name"} required={true} placeholder={"Name"}
                        name="contactName"
                        value={formData.contactName}
                        onChange={handleChange}
                    />
                    {errors.contactName && <p className='error'>{errors.contactName}</p>}
                </div>
                <div className="div2">
                    <InputField label={"Job Title"} required={true} placeholder={"Postion"}
                        name="jobTitle"
                        value={formData.jobTitle}
                        onChange={handleChange}
                    />
                    {errors.jobTitle && <p className='error'>{errors.jobTitle}</p>}

                </div>
                <div className="div3">
                    <InputField
                        label={"Company Name"}
                        placeholder={"Type Company Name"}
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                    />
                </div>
                <div className="div4">
                    <InputField label={"Email"} type={'email'} required={true} placeholder={"Type Your Email"}
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {errors.email && <p className='error'>{errors.email}</p>}
                </div>
                <div className="div5">
                    <InputField label={"Phone Number"}
                        type={'number'}
                        required={true}
                        placeholder={"(-)(-)(-)"}
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                    />
                    {errors.phoneNumber && <p className='error'>{errors.phoneNumber}</p>}
                </div>
                <div className="div6">
                    <InputField label={"Web Address"} placeholder={"Type Your Web Address"}
                        name="webAddress"
                        value={formData.webAddress}
                        onChange={handleChange}

                    />
                </div>
                <div className="div7">
                    <TextArea label={"Exact wording to be used on the logo Example:"} subtitle={"Walkers OR Walker and Son Limited OR Walkers, Boots for people going places."}
                        name="wording"
                        value={formData.wording}
                        onChange={handleChange}

                    />
                </div>
                <div className="div8">
                    <TextArea label={"Do the words in your Company name have a specific meaning ?"}
                        name="meaning"
                        value={formData.meaning}
                        onChange={handleChange}
                    />
                </div>
                <div className="div9">
                    <TextArea label={"Slogan / motto if you want to include"}
                        name="slogan"
                        value={formData.slogan}
                        onChange={handleChange}

                    />
                </div>
                <div className="div10">
                    <TextArea label={"Objects or images you want to include"}
                        name="objectsImages"
                        value={formData.objectsImages}
                        onChange={handleChange}

                    />
                </div>
                <div className="div11">
                    <TextArea label={"Short description of product / service / organization"}
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        row={2}
                        column={2}
                    />
                </div>
                <div className="div12">
                    <TextArea label={"Competitors and similar business"}
                        subtitle={"If you would like us to look at any of your competitors web sites or those who have similar business to yours If you would like us to look at any of your competitors web sites or those who have similar business to yours"}
                        row={2} column={2}
                        name="competitors"
                        value={formData.competitors}
                        onChange={handleChange}

                    />
                </div>
                <div className="div13">
                    <TextArea label={"Logos you like and why ?"}
                        subtitle={"Providing examples of logos you like will help us understand your taste better and also the style you are looking for"}
                        name="logosLike"
                        value={formData.logosLike}
                        onChange={handleChange}

                    />
                </div>
                <div className="div14">
                    <TextArea label={"Logos you dislike and why? Provide us the logos you dislike and tell us why."}
                        name="logosDislike"
                        value={formData.logosDislike}
                        onChange={handleChange}

                    />
                </div>
                <div className="div15">
                    <TextArea label={"Do's"} row={2} column={2}
                        name="dos"
                        value={formData.dos}
                        onChange={handleChange}

                    />
                </div>
                <div className="div16">
                    <TextArea
                        label={"Dont's"} row={2} column={2}
                        name="donts"
                        value={formData.donts}
                        onChange={handleChange}

                    />
                </div>
                <div className="div17">
                    <TextArea
                        label={"Any other information you consider important to mention"} row={2} column={2}
                        name="additionalInfo"
                        value={formData.additionalInfo}
                        onChange={handleChange}

                    />
                </div>
            </div>
            <div className='detail2'>
                <div className='form-info'>
                    <h1 className='heading'>Which designs do you like?</h1>
                    <p className='text'>Let's start by helping the designers understand which styles you prefer.</p>
                </div>
                {data.map((elem, categoryIndex) => (
                    <div className='logo-types' key={categoryIndex}>
                        <div className='logos'>
                            {elem.images.map((logo, logoIndex) => {
                                const isChecked = selectedLogos[elem.title]?.includes(logo.text) || false;
                                return (
                                    <div className={`logo-box ${isChecked ? 'selected' : ''}`} key={logoIndex}>
                                        <label className="checkbox-container">
                                            <input
                                                type="checkbox"
                                                className="logo-check"
                                                checked={isChecked}
                                                onChange={(e) => handleCheckboxChange(elem.title, logo.text, e.target.checked)}
                                            />
                                            {/* Real text node (not a ::after pseudo) so the tick shows up in the html2canvas PDF */}
                                            <span className="checkmark">{isChecked ? '✓' : ''}</span>
                                        </label>
                                        <img src={logo.image} className='logo-img' alt={logo.text} />
                                        <div className='text-box'>
                                            <p className='logo-text'>{logo.text}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}


            </div>

            <h1 className='detail3-info'>Business Card Details</h1>

            <div className="detail3">
                <div className="detail3-div1">
                    <InputField
                        label={"Name"}
                        placeholder={"Type Your Name..."}
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>
                <div className="detail3-div2">
                    <InputField
                        label={"Email"}
                        type={'email'}
                        placeholder={"Type Your Name..."}
                        name="personalEmail"
                        value={formData.personalEmail}
                        onChange={handleChange}
                    />
                </div>
                <div className="detail3-div3">
                    <InputField
                        label={"Designation"}
                        placeholder={"Type Your Designation..."}
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                    />
                </div>
                <div className="detail3-div4">
                    <InputField
                        label={"Personal Phone Number"}
                        placeholder={"Type Your Phone no..."}
                        name="personalPhone"
                        value={formData.personalPhone}
                        onChange={handleChange}
                    />
                </div>
                <div className="detail3-div5">
                    <InputField
                        label={"Company Address"}
                        placeholder={"Type Your Address..."}
                        name="companyAddress"
                        value={formData.companyAddress}
                        onChange={handleChange}
                    />
                </div>
                <div className="detail3-div6">
                    <InputField
                        label={"Company Phone Number"}
                        placeholder={"Type Your Company Phone No..."}
                        name="companyPhone"
                        value={formData.companyPhone}
                        onChange={handleChange}
                    />
                </div>
                <div className="detail3-div7">
                    <input
                        type="file"
                        onChange={handleImageChange}
                        className='file-upload'
                    />

                    <p className='file-info'>Max. file size: 50 MB.</p>
                </div>
                <div className="detail3-div8">
                    <button className='submit-button' onClick={handleSubmit} disabled={loading}>
                        {loading ? (<><span className="btn-spinner" aria-hidden="true"></span>Submitting…</>) : "Submit"}
                    </button>
                    {/* <button className='cont-button'>Save And Continue Later</button> */}
                </div>
            </div>

        </div>
    )
}
