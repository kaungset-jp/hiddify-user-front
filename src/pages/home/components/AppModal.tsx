import React, { useEffect, useState } from 'react'
import { isRtl } from '../../../utils/languages';
import { Text } from '../../../designSystem/Text'
import styled from '@emotion/styled';
import { Button, ButtonProps, CardMedia, CircularProgress } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import useAPI from '../../../hooks/useAPI';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import copy from 'clipboard-copy';
import Appstore from '@assets/icons/applestore.png'
import Playstore from '@assets/icons/playstore.png'
import Microsoft from '@assets/icons/microsoft.png'
import Direct from '@assets/icons/direct-download.png'
import Linux from '@assets/icons/linux.png'
import Snapcraft from '@assets/icons/snapcraft.png'
import Apk from '@assets/icons/apk.png'
import { useTranslation } from 'react-i18next';

enum icon {
  APP_STORE = "app_store",
  GOOGLE_PLAY = "google_play",
  APP_IMAGE = "appimage",
  SNAPCRAFT = "snapcraft",
  MICROSOFT_STORE = "microsoft_store",
  APK = "apk",
  DMG = "dmg",
  SETUP = "setup",
  OTHER = "other",
}

const stores = ['app_store', 'google_play', 'snapcraft', 'microsoft_store']

const AppModal = ({ profileUrl }) => {
  const { i18n: { language } } = useTranslation();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [apps, setApps] = useState<any>([])
  const [showMoreApps, setShowMoreApps] = useState(false)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [app, setApp] = useState<any>()
  const getApps = useAPI('apps/', 'get', { reactQueryOptions: { enabled: true } });

  const CopyLinkButton = styled(Button)<ButtonProps>(() => ({
    color: '#455FE9',
    backgroundColor: '#E0E4F5',
    border: '1px solid #E0E4F5',
    borderRadius: '8px',
    minWidth: "170px"
  }));

  useEffect(() => {
    const element1 = document.getElementById('appComponent')
    const element2 = document.getElementById('appsComponent')
    if (app) {
      if (element1) {
        element1.classList.add('morph-in')
      }
      if (element2) {
        element2.classList.remove('morph-in')
      }
    } else {
      if (element2) {
        element2.classList.add('morph-in')
      }
      if (element1) {
        element1.classList.remove('morph-in')
      }
    }
  }, [app])

  const determineDownloadSource = (iconType: string) => {
    if (iconType === icon.APK) {
      return { img: Apk, title: 'APK ဖိုင်' };
    } else if (iconType === icon.APP_STORE) {
      return { img: Appstore, title: 'App Store' };
    } else if (iconType === icon.GOOGLE_PLAY) {
      return { img: Playstore, title: 'Google Play' };
    } else if (iconType === icon.MICROSOFT_STORE) {
      return { img: Microsoft, title: 'Microsoft' };
    } else if (iconType === icon.APP_IMAGE) {
      return { img: Linux, title: 'AppImage ဖိုင်' };
    } else if (iconType === icon.SNAPCRAFT) {
      return { img: Snapcraft, title: 'Snapcraft' };
    } else if (iconType === icon.DMG) {
      return { img: Direct, title: 'DMG ဖိုင်' };
    } else if (iconType === icon.SETUP) {
      return { img: Direct, title: 'Setup ဖိုင်' };
    } else {
      return { img: Direct, title: 'Setup ဖိုင်' };
    }
  }

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const results: any = []
    if (getApps.data && getApps.data?.length) {
      for (const item of getApps.data) {
        results.push(item)
      }
    }
    if (!showMoreApps && results.length) {
      setApps([results[0]])
    } else {
      setApps(results)
    }
  }, [showMoreApps, getApps.data])

  const downloadApp = (link: string) => {
    window.open(link);
  }

  const importApp = (link: string | undefined) => {
    if (link) {
      window.open(link);
    } else {
      copy(profileUrl)
    }
  }

  return (
    <div className={`max-w-[400px]`}>
      <div id='appComponent' className={`${app ? 'flex morph-in' : 'hidden'} flex-col gap-6`}>
        <div onClick={() => setApp(null)} className='bg-[#FBFBFB] rounded-2xl py-3 px-2 cursor-pointer'>
          <div className='flex gap-2'>
            <div className='flex items-center justify-center p-2'>
              {isRtl(language) ? <ArrowForwardIosIcon /> : <ArrowBackIosIcon />}
            </div>
            <div className='bg-[#F2F4FB] w-[50px] h-[50px] p-2 rounded-lg flex items-center justify-center'>
              <CardMedia
                sx={{ height: '100%', width: '100%' }}
                image={app && app?.icon_url ? app?.icon_url : ''}
                title="Kaung Set Premium VPN"
              />
            </div>
            <div className='flex items-center justify-center'>
              <Text fontSize='base' fontWeight='regular' className='text-[#495057] line-clamp-1'>
                {app && app.title ? app.title : ''}
              </Text>
            </div>
          </div>
        </div>

        <div className='flex flex-col gap-4'>
          <div className='flex flex-col gap-2'>
            <Text fontSize='lg' fontWeight='medium' className='text-[#212529]'>ဒေါင်းလုဒ်လုပ်ရန်</Text>
            <Text fontSize='base' fontWeight='regular' className='text-[#495057]'>
              App ဒေါင်းလုဒ်လုပ်ရန် အောက်ပါတစ်ခုကို ရွေးပါ:
            </Text>
          </div>
          <div dir="rtl" className='grid grid-cols-2 gap-1 md:gap-4 px-0 md:px-10'>
            {app && app?.install && app?.install?.length ? app?.install.map(item => (
              <div
                dir={isRtl(language) ? 'rtl' : "ltr"}
                onClick={() => downloadApp(item?.url ? item?.url : '')}
                className='w-full bg-black rounded-md flex items-center gap-2 py-1 px-2 cursor-pointer'
              >
                <div className='bg-transparent w-4 h-4 md:w-6 md:h-6 flex items-center justify-center overflow-visible'>
                  <CardMedia
                    sx={{ height: '100%', width: '100%', backgroundSize: 'cover' }}
                    image={determineDownloadSource(item?.type).img}
                    title="App Logo"
                  />
                </div>
                <div className='flex flex-col'>
                  <Text customFontSize={8} fontWeight='semibold' className='text-[#FFF]'>
                    {stores.includes(item?.type) ? 'ဒေါင်းလုဒ်ရယူရန်' : 'တိုက်ရိုက်ဒေါင်းလုဒ်'}
                  </Text>
                  <Text fontSize='sm' fontWeight='semibold' className='text-[#FFF]'>
                    {determineDownloadSource(item?.type).title}
                  </Text>
                </div>
              </div>
            )) : null}
          </div>
        </div>

        <div className='flex flex-col gap-4'>
          <div className='flex flex-col gap-2'>
            <Text fontSize='lg' fontWeight='medium' className='text-[#212529]'>App ထဲသို့ ထည့်သွင်းရန်</Text>
            <Text fontSize='base' fontWeight='regular' className='text-[#495057]'>
              App ကို ဒေါင်းလုဒ်လုပ်ပြီး Install သွင်းပြီးပါက အောက်ပါ ခလုတ်ကို နှိပ်လိုက်ပါ။ VPN ကို အလိုအလျောက် ချိတ်ပေးပါမယ်။
            </Text>
          </div>
          <div className='w-full flex items-end justify-between'>
            <Text
              onClick={() => window.open(app && app.guide_url, "_blank")}
              fontSize='xs'
              fontWeight='medium'
              className='line-clamp-1 text-[#495057] underline underline-offset-4 cursor-pointer'
            >
              {app && app.guide_url ? 'အသုံးပြုနည်း ဗီဒီယိုကြည့်ရန်...' : ''}
            </Text>
            <CopyLinkButton
              style={{ textTransform: 'none', fontFamily: 'var(--ui-font)' }}
              onClick={() => importApp(app && app.deeplink ? app.deeplink : undefined)}
            >
              <Text className='text-[#455FE9] mr-2'>
                {app && app.deeplink ? 'App ထဲသို့ ထည့်သွင်းမည်' : 'Link ကူးယူရန်'}
              </Text>
              {app && app.deeplink ? null : <ContentCopyIcon />}
            </CopyLinkButton>
          </div>
        </div>
      </div>

      <div id='appsComponent' className={`${app === null ? 'flex morph-in' : !app ? 'flex' : 'hidden'} flex-col gap-6`}>
        <div>
          <Text fontSize='base' fontWeight='regular' className='text-[#495057]'>
            အောက်ပါ App တစ်ခုခုကို ရွေးချယ်ပါ:
          </Text>
        </div>
        <div className='flex flex-col gap-3'>
          {getApps.isLoading ?
            <div className='w-full flex justify-center items-center'>
              <CircularProgress size={30} thickness={4} />
            </div>
            :
            <div className='flex flex-col gap-3 max-h-60 overflow-auto'>
              {apps?.map((item) => (
                <div onClick={() => setApp(item)} className='bg-[#FBFBFB] rounded-2xl py-3 px-2 cursor-pointer'>
                  <div className='flex gap-2'>
                    <div className='bg-[#F2F4FB] w-[50px] h-[50px] p-2 rounded-lg flex items-center justify-center'>
                      <CardMedia
                        sx={{ height: '100%', width: '100%' }}
                        image={item?.icon_url ? item?.icon_url : ''}
                        title="Kaung Set Premium VPN"
                      />
                    </div>
                    <div className='w-full flex items-center justify-between'>
                      <div className='flex flex-col'>
                        <Text fontSize='base' fontWeight='regular' className='text-[#495057]'>
                          {item.title ? item.title : ''}
                        </Text>
                        <Text fontSize='sm' fontWeight='normal' className='text-[#212529]'>
                          {item.recommended ? '*အကြံပြုထားသည်' : ''}
                        </Text>
                      </div>
                      {isRtl(language) ? <ArrowBackIosIcon /> : <ArrowForwardIosIcon />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          }
          {getApps.isSuccess && getApps.data && getApps.data?.length > 1 ? (
            <div>
              <Text>
                {showMoreApps ? (
                  <div onClick={() => setShowMoreApps(false)} className='flex items-center justify-center gap-2 cursor-pointer'>
                    <Text fontSize='sm' fontWeight='normal' className='text-[#495057]'>ပြန်ပိတ်ရန်</Text>
                    <ExpandLessIcon className='text-[#495057]' />
                  </div>
                ) : (
                  <div onClick={() => setShowMoreApps(true)} className='flex items-center justify-center gap-2 cursor-pointer'>
                    <Text fontSize='sm' fontWeight='normal' className='text-[#495057]'>အခြား App များကြည့်ရန်</Text>
                    <ExpandMoreIcon className='text-[#495057]' />
                  </div>
                )}
              </Text>
            </div>
          ) : null}
        </div>
        <div className='flex flex-col gap-2'>
          <Text fontSize='lg' fontWeight='medium' className='text-[#212529]'>ကိုယ်တိုင် ထည့်သွင်းနည်း</Text>
          <Text fontSize='base' fontWeight='regular' className='text-[#495057]'>
            သင်အသုံးပြုမည့် VPN App မပါဝင်ပါက Link ကို Copy ကူးပြီး App ထဲသို့ ကိုယ်တိုင် ထည့်သွင်းပါ။
          </Text>
        </div>
        <div className='w-full flex items-end justify-end'>
          <CopyLinkButton
            style={{ textTransform: 'none', fontFamily: 'var(--ui-font)' }}
            onClick={() => copy(profileUrl)}
          >
            <Text className='text-[#455FE9] mr-2'>Link ကူးယူရန်</Text>
            <ContentCopyIcon />
          </CopyLinkButton>
        </div>
      </div>
    </div>
  )
}

export default AppModal
