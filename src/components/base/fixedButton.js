import { useState } from "react";
import toast from "react-hot-toast";
import { BiMessageRoundedDetail } from "react-icons/bi";
import { FiMail } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { VscLoading } from "react-icons/vsc";
import { API } from "src/network/API";
import { removeError, validateEmail } from "src/utils/functions";

const initialData = {
    name: '',
    email: '',
    message: '',
}


function FixedButton() {
    const [open, setOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false)
    const [formdata, setFormdata] = useState(initialData)
    const [successfully, setSuccessfully] = useState(false)
    const [error, setError] = useState({})

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true)

        if (!formdata.name || !formdata.email || !formdata.message) {

            setError(prev => ({
                ...prev,
                name: !formdata.name ? "Name is Required*" : "",
                email: !formdata.email ? "email is Required*" : "",
                message: !formdata.message ? "message is Required*" : "",
            }))
            setIsLoading(false)

            return
        } else {
            if (!validateEmail(formdata.email)) {
                setError(prev => ({
                    ...prev,
                    email: "email is not valid",
                }))
                setIsLoading(false)
                return
            } else {
                await API.createForm({ ...formdata, isChat: true }).then(res => {
                    setSuccessfully(true)
                    setFormdata(initialData)

                }).catch(err => toast.error(err?.message)).finally(() => {
                    setIsLoading(false)
                })
            }

        }
    };

    const handleChange = (field, value) => {
        setFormdata(prev => ({
            ...prev, [field]: value
        }))

        setError(removeError(error, field))
    }

    const handleToggle = () => {
        setOpen(prevOpen => !prevOpen);
        setSuccessfully(false)
    };
    return (
        <div className="fixed-div d-flex flex-column justify-content-evenly align-items-end">
            <form
                onSubmit={handleSubmit}
                className={`form-chat d-flex flex-column justify-content-evenly align-items-center gap-16 ${open ? 'active-chat' : 'hide-chat'}`}
            >
                {successfully ?
                    <><RxCross2
                        onClick={handleToggle}
                        size={24}
                        style={{ alignSelf: 'flex-end', marginRight: '10px', cursor: 'pointer' }}
                    />
                        <p className="succes-message mb-10">Your message was sent successfully!😍</p>
                        <button onClick={() => setSuccessfully(false)}>Send Again</button>
                    </> : <>
                        <RxCross2
                            onClick={handleToggle}
                            size={24}
                            style={{ alignSelf: 'flex-end', marginRight: '10px', cursor: 'pointer' }}
                        />
                        <p>Please fill out the form <br /> below and we will get back to you <br /> as soon as possible!</p>
                        <div className="w-100 text-center input-div">
                            <input type="text" placeholder="Name*" value={formdata.name} onChange={e => handleChange('name', e.target.value)} error={error?.name} />
                            {error?.name && <p className="error">{error?.name}</p>}
                        </div>
                        <div className="w-100 text-center input-div">
                            <input type="email" placeholder="Email*" value={formdata.email} onChange={e => handleChange('email', e.target.value)} error={error?.email} />
                            {error?.email && <p className="error">{error?.email}</p>}
                        </div>
                        <div className="w-100 text-center input-div">
                            <textarea style={{ fontFamily: 'Inter' }} placeholder="Hey there! 👋 How can we help you today?" value={formdata.message} onChange={e => handleChange('message', e.target.value)} error={error?.message} />
                            {error?.message && <p className="error">{error?.message}</p>}
                        </div>
                        <button type="submit" className={`sub-btn-chat d-flex justify-content-center align-items-center gap-4 ${isLoading ? 'loading' : ''}`}>
                            {isLoading ? <VscLoading className="spin" /> : <FiMail />}
                            Submit
                        </button> </>
                }

            </form>
            {!open && (
                <button
                    onClick={handleToggle}
                    className="fixed-btn"
                >
                    <BiMessageRoundedDetail size={45} color="#ffffff" />
                </button>
            )}
        </div>
    );
}

export default FixedButton;
