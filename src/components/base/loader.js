import { motion } from "framer-motion"
import geekSouqIcon from '../../Assests/icons/GeekSouq-Loader.png'

function Loader({ isLoading }) {

    return (
        <div className="loader-container" style={{ display: isLoading ? 'flex' : 'none' }} >
            <motion.img
                src={geekSouqIcon}
                alt="GeekSouq"
                style={{ width: 180, height: 180 }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{
                    opacity: 1,
                    scale: [0.6, 1.08, 1, 1.08, 1],
                    rotate: 360,
                }}
                transition={{
                    opacity: { duration: 0.4 },
                    scale: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
                    rotate: { duration: 1.8, repeat: Infinity, ease: "linear" },
                }}
            />
        </div>

    )
}

export default Loader
