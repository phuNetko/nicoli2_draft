import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

// import ArrowLeft from '../../assets/icons/ArrowLeft';
import { useSelector } from "react-redux";
import { IRootState } from "../../store";
// import Modal from '../../components/Modal/Question';
import React, { PropsWithChildren } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router";

export default function Header() {
  const { t } = useTranslation();
  const location = useLocation();
  const role = useSelector((state: IRootState) => state.auth.role);
  const roleTeacher = role === "teacher";
  const navigate = useNavigate();
  const path = location.pathname;
  const [searchParams] = useSearchParams();
  const { schoolId: isPageLogin } = useParams();

  const isPathFeedback = path.includes("/Feedback");
  const isPathClassFeedbackList = path.includes("/ClassFeedbackList");
  const isPathGroupFeedbackList = path.includes("/GroupFeedbackList");

  const isShowBackButton = () => {
    return (
      (roleTeacher &&
        (isPathFeedback ||
          isPathClassFeedbackList ||
          isPathGroupFeedbackList)) ||
      (!roleTeacher && isPathFeedback)
    );
  };

  const [showModal, setShowModal] = React.useState<boolean>(false);
  const [bodyModal, setBodyModal] = React.useState<React.ReactNode>("");

  const clickButtonBack = () => {
    const classId = searchParams.get("classId");
    const groupId = searchParams.get("groupId");
    const fiscalYearId = searchParams.get("fiscalYearId");

    if (isPathFeedback && !!classId) {
      navigate(
        `/ClassFeedbackList?classId=${classId}&fiscalYearId=${fiscalYearId}`
      );
    } else if (isPathFeedback && !!groupId) {
      navigate(
        `/GroupFeedbackList?groupId=${groupId}&fiscalYearId=${fiscalYearId}`
      );
    } else {
      navigate("/");
    }
  };

  const backToHome = () => {
    if (isPageLogin) return;
    if (roleTeacher) {
      navigate("/");
    } else {
      if (path.includes("SurveyNotice")) {
        setShowModal(true);
        setBodyModal(
          <BodyModal>
            <div className="text-left">
              <p>答えるのをやめますか？</p>
            </div>
          </BodyModal>
        );
      } else if (path.includes("Survey")) {
        setShowModal(true);
        setBodyModal(
          <BodyModal>
            <div className="text-left">
              <p>こたえるのをやめますか？</p>
              <p>※いまのつづきからはじめることができます。</p>
            </div>
          </BodyModal>
        );
      } else {
        navigate("/");
      }
    }
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const handleStop = () => {
    closeModal();
    navigate("/");
  };

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 flex items-center h-[56px] ${
        roleTeacher ? "bg-teacher" : "bg-student"
      } shadow-header`}
    >
      {isShowBackButton() && (
        <div
          className="flex items-center justify-center w-14 h-full mr-2 rounded-tr-[999px] rounded-br-[999px] hover:bg-[#69C0D9] cursor-pointer"
          onClick={clickButtonBack}
        >
          {/* <ArrowLeft className='text-white' /> */}
        </div>
      )}
      <div
        className={`text-white text-[20px]  cursor-pointer ${
          isPathClassFeedbackList || isPathGroupFeedbackList
            ? "ml-14 lg:ml-6"
            : "ml-6"
        }`}
        onClick={backToHome}
      >
        NiCoLi {roleTeacher && <span className="ml-2">先生用</span>}
      </div>
      {/* <Modal
        open={showModal}
        size='lg'
        leftLabel='やめる'
        rightLabel={t('続ける')}
        body={bodyModal}
        handleRight={closeModal}
        handleLeft={handleStop}
        handleClose={closeModal}
      /> */}
    </div>
  );
}

const BodyModal = ({ children }: PropsWithChildren) => {
  return <div className="text-left">{children}</div>;
};
