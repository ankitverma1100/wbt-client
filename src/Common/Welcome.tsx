import UcModal from "./UcModal";

interface Props {
  handleClose: () => void;
}

const Welcome = ({ handleClose }: Props) => {
  const host = window.location.hostname;
  const brand = host?.toUpperCase();
  return (
    <UcModal
      open
      title={<>Welcome to {host?.split(".")?.[0]}</>}
      onClose={handleClose}
      footer={
        <button type="button" className="btn btn-danger" onClick={handleClose}>
          Cancel
        </button>
      }>
      <div className="welcome-modal-text">
        <h5>प्रिय ग्राहक,</h5>
        <p>
          आपसे अनुरोध है हमारी कोई डुप्लीकेट साइट नही है हमारी आधिकारिक साइट
          '{brand}' से लॉगिन करें। लॉगइन करने से पहले साइट का नाम जरूर देख लें।
          आपके समर्थन के लिए धन्यवाद। टीम {brand}
        </p>
        <h5>Dear Client,</h5>
        <p>
          We don't have any duplicate site , You are requested to login with our
          official site {brand}. I only. Please check the site name before you
          login. Thanks for your support. Team {brand}
        </p>
      </div>
    </UcModal>
  );
};

export default Welcome;
