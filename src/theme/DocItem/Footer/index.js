// Opakowuje stopkę strony: komentarze Remark42 (anonimowe) pod każdą stroną, serwowane pod /comments/
import React, {useEffect} from 'react';
import Footer from '@theme-original/DocItem/Footer';
import {useLocation} from '@docusaurus/router';
import {useColorMode} from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const HOST_PATH = '/comments';

// Remark42 v1.18: skrypt czyta window.remark_config przy załadowaniu i rysuje w #remark42
function loadEmbed() {
  if (document.getElementById('remark42-embed')) return;
  const script = document.createElement('script');
  script.id = 'remark42-embed';
  script.type = 'module';
  script.src = `${HOST_PATH}/web/embed.mjs`;
  document.head.appendChild(script);
}

function Comments() {
  const {pathname} = useLocation();
  const {colorMode} = useColorMode();
  const {commentsPageBase} = useDocusaurusContext().siteConfig.customFields;

  // Jeden wątek na stronę: widżet tworzony od nowa przy każdym przejściu bez przeładowania
  useEffect(() => {
    window.remark_config = {
      host: window.location.origin + HOST_PATH,
      site_id: 'nexus-docs',
      // Bez ukośnika na końcu: /a i /a/ byłyby dwoma wątkami
      url: commentsPageBase + pathname.replace(/\/$/, ''),
      locale: 'pl',
      theme: colorMode,
      no_footer: true,
    };
    if (window.REMARK42?.createInstance) window.REMARK42.createInstance(window.remark_config);
    else loadEmbed();
    return () => {
      window.REMARK42?.destroy?.();
      // createInstance używa ponownie iframe'a, który znajdzie w węźle, a ten pokazuje poprzednią stronę
      document.getElementById('remark42')?.replaceChildren();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- zmiana motywu idzie przez changeTheme niżej
  }, [pathname, commentsPageBase]);

  useEffect(() => {
    if (window.remark_config) window.remark_config.theme = colorMode;
    window.REMARK42?.changeTheme?.(colorMode);
  }, [colorMode]);

  return <div id="remark42" style={{marginTop: '2rem'}} />;
}

export default function FooterWrapper(props) {
  return (
    <>
      <Footer {...props} />
      <Comments />
    </>
  );
}
