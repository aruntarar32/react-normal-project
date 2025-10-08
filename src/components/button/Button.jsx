import style from './Button.module.css';

function Button({ isOutline, text, icon, ...rest }) {
  return (
    <button 
      {...rest}  // ye sab extra props (like onClick, type, etc.) button ko pass karega
      className={isOutline ? style.outline_btn : style.primary_btn}
    >
      {icon} {text}
    </button>
  );
}

export default Button;