export default function Button({children, className="", ...props}){
  return <button className={`kp-button ${className}`} {...props}>{children}</button>
}
