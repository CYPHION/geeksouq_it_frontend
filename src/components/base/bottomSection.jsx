import { useNavigate } from "react-router-dom"
import Button from "./button"

function BottomSection() {
    const navigate = useNavigate()

    const goToContact = () => {
        navigate('/')
        // wait for the home page to render before scrolling to the contact section
        setTimeout(() => {
            var element = document.getElementById('go-to-calender');
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }, 300)
    }

    return (
        <div className="main d-flex justify-content-center align-items-center flex-column ">
            <p className="para-bottom">Have more questions or ready to <span>start building </span> <br /> your dream product?</p>
            <Button className={'btn'} children={'Contact Us'} onClick={goToContact} />
        </div>
    )
}

export default BottomSection