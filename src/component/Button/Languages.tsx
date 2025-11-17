import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Switch } from '@material-tailwind/react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleLocale } from '../../store/authConfigSlice';
import { IRootState } from '../../store';
import { LANGUAGES } from '../../utils/constants';
const Languages: React.FC = () => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const locale = useSelector((state: IRootState) => state.auth.locale);

  const [enable, setEnable] = useState<boolean>(() => {
    return locale !== LANGUAGES.KANJI;
  });
  const handleChangeLang = () => {
    const newLang = locale === LANGUAGES.KANJI ? LANGUAGES.HIRAGANA : LANGUAGES.KANJI;
    i18n.changeLanguage(newLang);
    setEnable((state) => !state);
    dispatch(toggleLocale(newLang));
  };

  return (
    <div className='h-[40px] flex items-end mb-2.5 px-4'>
      <p className='text-[15px] '>漢字</p>
      <div className='px-4 h-[20px]'>
        <Switch
          onResize={() => {}}
          onResizeCapture={() => {}}
          onPointerEnterCapture={() => {}}
          onPointerLeaveCapture={() => {}}
          checked={enable}
          onChange={handleChangeLang}
          crossOrigin=''
          color='light-blue'
          className='input-switch checked:bg-[#91c6f4]'
          circleProps={{
            className: 'border-none bg-white',
          }}
        />
      </div>
      <p className='text-[15px] '>ひらがな</p>
      <style>
        {`
            .input-switch:checked + label {
              background: #2c95ed;
            }
          `}
      </style>
    </div>
  );
};

export default Languages;
