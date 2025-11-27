import { useEffect,useRef } from "react"
import './modal.css'

const Modal = ({ isOpen,onClose,title,children })=> {
    const overlayRef = useRef(null)
    const modalRef = useRef(null)

    //close on esc
    useEffect(()=>{
        const handleEsc = (e)=> {
           if(e.key === 'Escape')
            onClose()
        }

        if(isOpen) document.addEventListener('keydown', handleEsc)
        return ()=> document.removeEventListener('keydown', handleEsc)

    },[isOpen,onClose])

    //Focus first element
    useEffect(()=> {
        if(isOpen && modalRef.current) {
            const focussable = modalRef.current.querySelectorAll(
                'a[href], button:not([disabled]), textarea, input, select'
            )
            if(focussable.length) {
                focussable[0].focus()
            }
        }
    },[isOpen])

    if(!isOpen) return null

    const handleOverlayClick = (e)=> {
       if(e.target === overlayRef.current) onClose()
    }

   return (
    <div className="modal-overlay" ref={overlayRef} onClick={handleOverlayClick}>
        <div className="modal-box" ref={modalRef}>
           <header className="modal-header">
            <h2>{title}</h2>
            <button className="close-btn" onClick={onClose}>x</button>
           </header>
           <div className="modal-content">{children}</div>
        </div>
    </div>
   )
}

export default Modal