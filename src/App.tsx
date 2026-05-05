import { useState } from 'react';
import type { ICard } from './types';
import { initialCards } from './data/cards';
import { CardGrid } from './components/CardGrid/CardGrid';
import { AddCardForm } from './components/AddCardForm/AddCardForm';
import './App.css';

function App() {
  const [cards, setCards] = useState<ICard[]>(initialCards);
  const [showForm, setShowForm] = useState(false);

  // 1. Ініціалізуємо стан значенням з localStorage, або Dust II за замовчуванням
  const [bgImage, setBgImage] = useState(() => {
    const savedBg = localStorage.getItem('lastBackground');
    return savedBg || 'https://images.alphacoders.com/439/439546.jpg';
  });

  // 2. Функція для зміни фону та його збереження
  const changeBackground = (url: string) => {
    setBgImage(url);
    localStorage.setItem('lastBackground', url); // Зберігаємо в пам'ять браузера
  };

  const handleAddCard = (newCard: ICard) => {
    setCards([newCard, ...cards]);
    setShowForm(false);
  };

  return (
    <div className="app-container" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="dark-overlay"></div>
      
      <header className="main-header">
        <div className="header-left">
          <div className="cs-logo">
             {/* Перевір, чи файл cs-logo.png лежить у папці public */}
             <img src="/cs-logo.png" alt="CSGO" />
             <div className="logo-text">
                <h1>AWP INVENTORY</h1>
                <span>Global Offensive Collection</span>
             </div>
          </div>
          
          <div className="bg-controls">
            {/* Використовуємо нашу функцію changeBackground */}
            <button onClick={() => changeBackground('data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUTEhMWFhUXFhgaGBcXFRgZGBoaFxcaGhcYGBgYHSggGholHRcYITEhJSkrLi4uGB8zODMsNygtLisBCgoKDg0OGhAQGi0lHyUtLS0tLS0tLS0tKy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tK//AABEIAJsBRAMBIgACEQEDEQH/xAAcAAABBQEBAQAAAAAAAAAAAAADAQIEBQYABwj/xABGEAABAwIDBQUGAgcGBQUBAAABAAIRAyEEEjEFQVFhgQYicZGhEzKxwdHwQuEUI1JicpLxM1OCssLSBxaDk6JDRGNzsxX/xAAZAQADAQEBAAAAAAAAAAAAAAAAAQIDBAX/xAAgEQEBAAIDAAMBAQEAAAAAAAAAAQIREiExA0FRYRMy/9oADAMBAAIRAxEAPwDCtKKxCARGkJGM0qRSKj028lIYUjS2PRaZQWFEpuQafQ16Iz3aFAoFOqOsE4mg4/8As3eHzBQ3GQYuWuFucAx98U/aA/Vk8Y+IQM0VOTx/5MuPNs/yoC1xxztoTPdoNaJm4a97WmTqS0C/FOwtVuQU4IiQJdIcP2YUJtXRp/DIHhJIF+RQ6r50GhGnkFjn20x8dtDDjI807NNy3e0j5blVbCxMVM0GAQfGCDAPFSsZii3vkGLB3XQlUxxpgAGAJjlJlTjL9pyeh7C7Ry99Su5xc6MjGSSTOgYFssJVc8Amm5k7nEZuoGizPYTD0aOGZXquY2pVzQ57mtIaHFoa0uO+JMceS1lLEscJa4OHIz8F1Yf2sMp/Dw1ODU8BLC1Z6MDU4NTk4BA0YYAk2CflUXF4hrTlqCGPtm3AncTunj/VUbO0QpPbRqTmZ7UHQA5AMkk6TKxvyyXS58dsagBPa1VGF2ga9b2bRDGtDnGxDiZGUQb3BH+E8pvAFeOfLwrjpXbS3eB+K872hVw+EbUlwfXq5yWMvl9oZcTJ1MASSNLLc9p6LntLGVPZvLLOABi547t3G9l4vX2fUDy06yZOpkEyDzkeq5Mu8727MP8AiL3svXea+aiGuN4FQuaCY0JDXH0Wk7V1CW0iOLp5nuzf78lUdkcA+k9pLbnSdLxed1lb9qWuLmSIbFoEybySdQbNtzUe5dL+mYqAwTzTsO6+vEfRNe/lN9PHkkptv1t8/vkqgr0jsGB+juvf2rp5HKwD0A9VM2ttGox2RgaLA5jJN5nuiFmOyXaLD4b2tLEVm08xY9odMSQWuuB+43VW21doUqjs1N7KjMgOZjg4ane2VtnlZhNOeYy53aNUcXO77y93FxsJ4NFh0Cm0sIGxb8rdB6Kmwxggd6zWgEjXVaAvnSCZ3XhcuToxVT2HNxF+n6weVh6J9SkSSBabm3gI5KVVZr6QkDxZoIzb7iRYHTySyvJWM0gYvAwBlAAnQAC5323m6g4ul+qqH90x1EK9r3FlU4qmSCIJEdfhzUeXavYrMdTltt5gdWPHz0Qmz+rkEE0xmkEQe6YM6a6clLqMOhAFrb/AzxQarSACSb6z81f+kTw/UPFmSPABciVQSbEabp+S5Q0l08/aUVhQWIgK9BwpAcj0yozH+aK0pGmsciByhipwRWuQFphnJa9QCyBhXa+Cj4mt8UySMZVmmRxLfiPoq5lSalQf/JSI9AfSyNVqdwfxN+IUGgf17uZHo5p+SA0BPfO+wj4fTyUeqzMASTBiMlhyuLnxRnVSDbfIQmEAADQAAfJY5+tcfAHh7A6Hy1wIcHgOseIcLgeYWZp2d3t0jqBb1hams0ik4XPdMcd5npqqTYVAOxWHZY56rAZJAguGad+m8KsU5Nt2HGNbTbWpYejUpuJ1yNrEBxBh57xvMZieS9EwuND25oc2PeD2w5pGocN3wIgixT2UWMaGta1rGgAAABrWjQAaABZnb+IfUeaVB1NjCwh1RoDnv1lotAA0m57xgha7mMY8blWowmIbUbnYZaS4A8cri0+rSjgLyLZvaPFYYZKbmljSTle0QJcZggg3IJ1K3fY/bVbEsqOqtYC14y5ZHdLdDrcEHz3QnM5SuFjRhqhbZ2m3D0jUfzjp4/DepbX8WnpB/P0WAxeOfiH1XVx3W03ljWus0EEREQHXu6T5Kfkz4w/jw5VNq9taZYRXpZ6LhBc27YdudcweTspssZtjGsa17qbnuOQNaXiZbmFw4amABf8AZRDSa6WtbEnRziQTuJ0FvBZ/GZQ7K2cs3iOpaCbeBPksLvK9tuOvHp//AAqxT3YZwDGw15z1C+CSbwBBsBBkke8ea22I2hSpsNSpVY1g1cXAAcvHkvKsBgaby9tJwAg+zod59IwAczhmyufBb74cTBPJtts3s4M3tKhDiRdoYGtbvhrQ4AC/7Kv/AF4RM+PlV8O0FLEOc6nm9my2dzS0OiSXNzEHKJ1ISVsNTFzTbLqjc3Ekw2TxgAeSiPYHB7BDQ5uUgbgQRpAg/RFxuLLcu+XAaxHQLmyz3lt0THU0mYii0OYWwIcJHKDaBzhUfa3EDuuIcSHRcHQgkkHTh5DgtJTFh98Fnu2IHs2/x/6XImWhxZEukyN548k1p7vnHUmE0lcHSNPVaQqFUwjHuc4i5DZtyj5KNVwVNsGSwkgAtJBk6XHRSm1CN8btfvghVm5rHcQdeBkLTbOxIwe0sTT0qiqATap3jbdmBzepWgwHbpsD21FzbmXU++zkf2vIFZmh3c3AuJ8J3KwoPDvFKyX2HLY2eA2lTrkGhWpvgkvGaHBuVwuHQW3jcE5ppVHOdSLakQ1xDpbI4cfHksLTwlOrnzMHcdE8RlBmesK02JtVtJxazKQI/Hb/AMbb1Fx14cu/WtFIERp6fNR61Ft9TbST9VNw9Qkd4t6TB80024W+SxrSKmrhgYgN8pQDhOnL+itcS4RJ05/IKH+msMyYvGmulxraXRfgVOlbQ3YIGO7NtSQFylvxNNtnPE/xgekrk9Ft4+xyIHITSisK9ByCgojHoIKcwoCSwo2dRmuhOL0jWeDfMqt2pVMCDvUzBVNVX467r8/kmSMzFOiJtIOg3aJ9PEw7NYmUtKgOPwRhhQfxW8PzSNIdtMmO6NToePRSKOKBEwddPz6KK3Z/BzfJw+SHiKLmixFjfWDwO7iVOUVKtWVJ0/P+mqhbEAZXY4QMjgS46d1wE8BAv6qLQxtVo0B8ZXUcSWkksmQQe9xPglIdr1mtic1CqXVBlc0EOkOaRIc6CDEbtbqKxrW0sx0bTffdEEnhwXmeHxjaYOQVWk6w4BjuGZoN/XRW+G7XlrCxzS5pBA3EdY9IU5Y2ljqBbTzB2YMztc0aciT81ruw20BTp1AYBLmWJ0sdSsV//ZpzlAed+nojUNoC4ZNyJJaRoDA9Qq7HVeiYTahJcKr3TIMCwNtABwjdxCoqFdr24lzA8MFKAXtyzOsTqJDlX0NoMIBc8AniDHnEK+xW0sO6i6KjHdx2ZrHtLrgyNZEujzWWW1YMzg/7QSLCXEcmtLjbwCqa1JmVzjHtO+RwLs1Nto0EPd/IVYUsO97opU3v8BA8C4mNE7HbKqCmHOygl/swxpzZXEZoe4f4fBV9nS9n3NY99So4NJex7CTcnNBaJuZY5468ltcNmNaq4uOXKwAcLEn81VbOpYSkXzkBYb1XkAEb4LtDPyUDavaejlexr8+YOEtBdINhyESd4UZbyvSsdT1MrYwNxYObuuaGkA2zSdRwup21sQCGgESHCQDzWCGNBN5G7Nld6gAlXh2jhi1mWozOPemWePvxJSy+Pw5k2GBbUFeq9z5Y4MFNuYnIA1odY2BLpNuAQO1Ymm3U9/8A0u+qz/8AzA51UOpwQAI7wOk63438uSHj9utrFzYMtg5iYFpBytgRrvlLWW90dfSA43PRDbT5ajyTa+IDYJOrg0QN54p5qCNVYoTt54FQsViMpG+dwUqs6Bu9FWYs3aea0njOjMxTzozqXfIKThadZ9RjM+UOIBLWttzuZNvDxCShTspFOnUJApRnMxInQS6LxIHEI2NJG0ezUT+u9oBEB7jncbTDbtHV2gUelsp7XGGEZYcCILQZEHMDl3aTKs8JsHEvPfqvb/Ccv/5wn1+zlOSBSqVHX70tvGl3uBlRM/7tVxScJt72NJgfXoZ859oG1MxDeWTN3uV7ynYvtvRg+zbVJvB9mMs8bvaSNVXDsdWJ7rABxc7gP3GnfboSpQ7Gvn3284aSYIt7zhFwfJGsKXcV1XbtWq7u0zyJeAP5Q0/5kys3FESQweAc7/M4j0VnQ2U1jC59VzY1Iybp90hrjvH8qdRZhqg/tPaa+9WdJmfwkg/i4bhwS6nh9/bK1quIBj2jhyADB5AALlrqmyaDrmk3fqydSSd3Ek9Vyr/SFwrzZFahJ4K3YiapwKGHQlzoAjCUVpugAkJRUSCzomAq/Eu7ycyrqo1V0lMJFJ3P1/NSqbxy8x9UCjs2q64pPP8AgdHnClDYtf8Auj5CfIo7HR7XcB6/kuLtbb/v4LmbCxH907oJ+CK3YuKH/oVT4U3HceSVlOWIpn9n1CQ1Le4fL81NOzqw1oVR/wBN/wBECo0t94Fp5gj4qForo/ZI6FcaYRg+dEJ7zf6KpN+FvQeEaPadCpGPwoNQQCO7xA3neVGwzu+Oqtqk5gcocAN/9Cl9j6Mw+zTEgG2/2zvkEShTqkHI6oLEGKs21Ih4uE5haRejyPu/ROosaPwE+EC0CN6pKK3aWLoACnXc1s2aWNA9QWn4ouAFas11epWdOYNs7JpJ0bA/qo+0y0s7rX9XW04Sh7FxBDXM3Eg67xb4H0UZT8Vjf0PGUnuJzHMATGaT81N7NZHOex7RORxbA4A2Tamh8SoGDdFUEJa3NK8u13VAaLak26NLr8dElXCNNyLa/fVHrNDj6C/IifIlLVFgOUcUaG1U6kwtBIFzvGoy5ulvgmMoezqNjfI+wtTsXYtJ7JqBxIfAAcQAA1o3XNjxV0NiYcEH2TTHHMfiUrS2xOKw2kgG4MXFxpoeaXLr4n+i3FbDsax5yMbla7RjR+E744wsS6qcwBvrqAdD/XySk2dziNWPd/NVmJdp4hWuJqCHd1s8QI3clTV3aeIVyJ3tZU6pDbfFW/Zaq52KpU3+4TUMZjY+ydcRobaqgousrXs++MVQI19oG/zd35qbOqqXt6JnyWJJHEn4k/FL+nUxq9vhmbJ8Ggz6IO1sMHAtcAQWu7p45T8Fjux+CY5uc2c0HKRxjf5rDHCWbrXLPV1Gw2bgK9XLUqWue6CBLS0gSXEk6jeNOSdjtlmS4OAMQAX243yjmVb7GeTTgGwc4c7OIHhon4hvLyXRwjDlWJxOxstFxdUzFrTYPqEETYd4gAAZdeCwuHxYo1mVACQ0h0G5IgTfwJXru0qBNGrc3pm0aWJJnyXi2JJJk7x8kSfR7ekUsbna1+gc1rgOAcJj1XKFsd04ej/9bR5CEi5bO3RL088ldmTVwXe4z8yUOQyuBQBcy5r0IOUvB4J1T3S3q4BAIHSmsrH8BLeYs49dQOQSNa0ktNRgA1d3iDyblaTzKKyjS3129KdQ/wCkJkBUJkd5xJ5lFBcLio8eDj8imYcUy5xfUygWachMjwGm7zUmaH98f+07/cgCUto1iINarAiIqEaibmRPVc2vU3YiuP8Aqu+qhYZzb53ZbNixIJjlou/SBx+KVOCVtq4lriBia/8A3Xj/AFKdT2jjB/7up4F7nD1MKkLu9POVMbXO6fJG6Ok87VxJflc+k+09+jSM9ck8d66vV7suDRxygx0v8lXVahkHhPL7tKM6s4iCCfD5pUz6RGcKdUeM4BDjbcY+YVKxxadCBukKU+q4m2bpPyS0e+lrTeBP9p0J/wBy6hWBm9ToTGgj8WqrmVKn7/l+SQVnAx3h6aqkpGPf3bF/nbTTVRdlO7yZWzkQc3h+STCUagNmHoJ+CVOLOq+xA4lVrHd8EECFOpbMxLyctKp/I4/JTKfY/Fm/snTzLB8TKmair2XZ9b2pnMGxeCCZiJi2vJWtPBtkH21i5zR3ALhpdfv77xqq+n2IxwNqTI4mowdbOV/huyuL7hcachxJIeSPdItbn/VTlZ9U5/RNgbQblDZMl7jMCPdYb31VnjNo+zEtym+93Lks6zA1cE9jKz6cvLj3JMQ0NgyBr8k7a20C5o7wsfjb5qLez0vMbWeaTiCyTP4Cfi7RYP8ASHFzQQ0WnT6HmtfUxwLDfUH1lYTEV5LYN4RhbSsguMfEnkgYKsxpl9MPBtcm3MQRfxUfEutr8FHZViPFayJ8aXEU6TCCxuYFgN3WkkgxA3EeqFgcYKNVlQNzFrg4AutabaKrFSWk7hEepKZVdcdeCnX0prsR25e539iwR+87eI4KJsTabGMZTawtzODXOzyXAui4iBEgW4LLg3R8I6C3jmb/AJgjjJOhvb2js3igaRsCcz7yI94755+isH1ZWL7JbSY2mcztXWFvy0WmZtGidD6qp4mi4hxc1wtdpE34FeJ7SbDtI96REbz6L2LEYxhkAtuLd75yvG9p1JeY4nh8vFL7P6ars9tFow1MGJAINxucY38IXKu7OMruoj2YaWhzhfKTMzveOPBcs8pjtct0yZKQErpXSuhi4uShJCcAgFY6DKsaW03b3Hzn0P1VcFwE/kmScWUnfhA/hMehso9TCD8LuhEeqFJ8UtOr/Q/mgG1MM+3d04XQYjVWdPE8iPD6H6qZhi2o5rTBzOAuL3MaFAVDaOaBynyQalMt94Qvbtj9m9mNMexa58QRVlxEb/Zv7oPMNVw3sth9aTfZniwBvmIg+QU8oerHz1ToufZjXO/hBPwU/D9ncW/3cPV/kcPiveMPs2tQtTNN7Z0cMjvAOEhXOCqPcO/TLCNxLSD4Fp+SeyfP1PsdjzrQeB+8rCj2Txp3N8nH4MK94zcQnMI3JcjeIv7CYuoACLgyCKdT/ar/AGT2Zr0mgVKZfzNFrhG73mZuuZeqAp0ouqW7HmGO7MioQ6KjOOWlA+CinYmHpe+HP/idHo2I6r1mUhhRx/KuZfx5G/ZOGef7F3QujzLiESjsagLNa6eHtHdRpE+K9JxWy6DrlgB4t7p9NVTbQ2RTb3g8GNziflYqLMlS4s9h9hNmbjlkondvPsp9VbMwWX3YbyAA+Se1vCB4fcIrRwPndRbv1ejG0DxJRGsO+ehhKCQfsJxclo0TGbGo1YNRmYjQkyRPCdFV1+xmGd+03wefhKvqj2+Hkmhw3R1TJnX9jKZEe2qxw7v+1Vz/APh1Q/vqw6t+bVsjPAdEUczKJlYNRgav/D+kCP1tUjjlaQPG4QavY+g0WxDZsACwamIkh1tRdegvpg6x97kClhaQnK0DjAjRPnl+lxjIYLsphWvDarjUJ0ADWN6jMXHxCu3dlsH/AHDDbeIVv7Jm6P5U8EnST0hLlf09RS/8s4MGfYUurQR5Gyr6vZzAknusaZnuuykQbwGkCB4LTYikHCHaeJ+Sgv2ZTOj3sEk91xAk6mDvS5Uaihd2Ip606z2zoCZG7r6oD+xdQaYhsb5Y707y2NJoAAzF0bzBJ8Uj2B3D1T5UaYar2OrbqzCZ4OsORzeG5VVbsRiXGzqWpMlx+QK9GqYcj8Sh1MO7j8T5SjnYOMZTY2ysdhmFjBhyC7N3w5xBIAiQ3SyRaf8ARHbyfULkrls5NPHhTTxTXBdK63OdkShqZmTS9AEcLKOxPzapgcgHykTA5KCgHgcCnB5Go8k0FOBQGu2L2jflaC/MB+F4D29M129IW02X2mFg7MzwOdv8rjmH8xXj1NvC3grLC7Rq0/3h6qLFSvd8FtcPEgh4/dM+bT3h5KdTqg/2bo5ajy3dIXimA7SNtq1w9Oq1Wze1JMZiHjiTDv5x85U70enof6XFnjLznu+e7qpGvNZjZ+3WPsHX/ZdAPQ6FT6VeLscG/un3T03HwjqnstLbLwMJvtnN94dRdUmK7TU2WdZwGk5uOhG6x1hZ3aXbnKNQPEgem9A03NfaTGtLiRAEkk6AbzwWQ2t/xEptH6qm6odxJFKn/O+5HgCvOO1Pap1eGtO/vECA4DQGfevBvwWYfUkyTJO83KqTZXpsNs9tsdVkDEU6LeFEyfA1BmM+BCpdn7YqMlpq1Xue8fi1JtJe4k79AJPEKnlKxriRl11tyVaLb1DD46mIbTxYp2917Xm+8y8zrPmtRgq7XD32u093ReTmoZDnRm5GwPKVY4bbVVgOXKZMmQTfzWF+P8azL9ejO2pTFVtLMMzgSOFiBl8bhSS/7leU1MS17s1QOLuLXAfImeqm4ephHWf+ktHHM1w/ypcByekB9tPiPgntAO5ZrYtDBtILK5J1vULfQZZ8CFd1sQ0RPmD8tVN6VO04R4ffJKZ1BPp9FBZi2kEjNad9ucnRPZi28+tpkbuKWz0lOceXkub0KAMSDp8/oihw3ykBHHiPU/IXS2+4+qCX8LX3/T71St+7oB2YcSPCPkg1WNcIdN9dU4vjWY5hM9pzHQoCM7Bjgf5iEQU2iSNfG3loie1BOoKY94/pZIz8w+x+aY+PuQgveNInp9VHqPAsSJ++Sey0kOd/D6fRcooeOa5Gxp4wuSJV2OchSEJy5ADITC1FITSgBwuBTiE2EweCnAoSUOSA4KsWbXp0rMo06zoGZ9YOLZ3hlNrhAGkkknloquUSiw2AEuOlpPQJWGvcNVwuL7mQYaufcLT+qedzb3a7h8dyg1GVaLi0m41B+RUPE4Wo3+0YRPER5Kwq7RNVgz3qN/F+03cTz3HjYpWHKmYDbsEB9r79OSJtXtbiRUcylUysb3YgGSNTJE6yFTNjVQRJE7/qZSkh2rGlWqPPerEZjxifGPH1SupsboOGus3m/JCwtCwJPipBxTM2hd03n4JURV4p0uQkXGe9OnWfggg7tTyWk8RfSo2Gqlsxvslp4R2ru4OJ16DVGa9rfcbJ/adc9BoPiimkMrm2kePx3oja5VcXk3PVFpuSJYjEJzK0pmExTW+9TDuevobLU7OwVJ7Q5tNpBGuUDxHPyUZZaXMdqNpG9X3ZzZZdLm1HhuhYJa09dCPVXeEwbAB+rAjcGiNfBWlMtEAbvIX4rPL5Nxcw0HSwdrQOCKcOW3B+d/CLIpezWeskfPwThiW/tSB8PEQstL2itpuJu4jXTjpMH6pzXkWzX3iPKbIzqgknNqLgzaPEfd0Gu8/gHkfuEQDOpmdfM/fBPLIGnUH8/FAY4gDMHRpu9Ym6MC3hr98EwcQQN5HPXrxTc3T0XGpAtc+nmUvtLHlxj4TKQdM/0CFVe4aEf4rDonudfWRy9LKO5pHHw+NkAHEUc2s89R1uo36Nuv5kn1B+CM/ERqY6HyiUJ9cbtfA+SRuOFA3O9fkUiA7FfcD5pEB5OEsJoK5pXc5TgOcffJIUsjr98l0oBspCnJEA2EhCfCSEAMppCKQmkIDqIuihxBJB1t0TKAuntSprGiCaTm7ozQdxG8cLSoJtDhxPwE/FS8PWApvJ/ZI6uED4+ihF3daObj8B/pKUMTluStpncR1Gngo9KopLXIogmW1z0Fh9ShMaXzDmsaN566AeCZin2S0Gy0HMGgWvM8bDeiQWieyot1zVDz7rfqnNrONqbQ0fugAdXFCNRjdBJ4v+TPqhVcQ5338OCY2JUge8cx4DTqfoglxPhw3JoCeAmkoCI1I0IoQBMMySGgFbzZrS1oa0ERyB+YWb7M4eXF5FogTxPBa/C4hohp36TMH74Ln+W96bYTrawok+HPjfqJ+imhh1gyI3FV5qtsOBjW0/IaXU7D4kzE303nf9Vks1lDjaN++T4pfYk6EjSem+N6XR2a9+cef3vXF94EgRwt1McEBzXQQQDwJNz6D4pmYu1k+8Y0Iv6blILjo5o1I1+UCPyUeqxm+3nPRLZuBgkkk/ukz4ayfXcnNg6SDItwm3e1TPZNdbMDfn0tb7Cj4imBoeXhzmbjkjZ6SKzTAgE8iZHTXlwQWBxBAMndIEzzvPoEmY21ExcRrF5B16cEJ727o1kwC0zpJ1v0QWiio4HvC/QETzGgTnVnEEXJG7hxggwo7qbmvzFzjIi+WAJmWgAAi58gpNHCtcGvJHetDTNhmiYJ1LY4yeKet+DYLqpJIE5RAkwJJB01t+arMRWIeAW9yxOUNIkkg2O82vxU7G0vZ7wbmwuQRroY8d9lW4l7R4jdfWeB0R3B1U2kKUe94SenAx4LlT1qgJ7xE75OX0g+i5Ggwf39lOJTQlXa5HdUoSFKg3LgE4LnIBpTmMkwuT6ejiigJwvZMITlyAaLJJTkiAVjczgJDQd50HMrsS8E92cosJ1gbzzOp5krqY7w8VaPpNOoCVujk2pkRtbiprqDeChVWgFG9izRXVp3JgPC3guCcmRoCcAlCeAgECeGpAiQgODFbbO2Q50F4hvDefHgrHY9MNpBwEGNd6taDZYCbk5deeWfDUrHL5PqNccP0fAYZrREACOIvePDVTGViQ0tYZMnKXWsDIsdd3mouHYCbornkuLTpOnQfVc9rbSSyg0uBJ8ANBz5lSaUGQOdrjWTFz6eij0KLQJA0FvP1RHMGZ3LLHHUb+qRJLGnSbfmiNFpkxw9Dr8FGi/X5buGgR6R0G4zbwJhBn1cTvuSNN7o3CCdOfLxCR9Y2tDiRuJEA30FjCFhriTOoOu8EQn41ga8gaQfQWk8k/QC5l7S2+g+MGR9lCLiDeSPpqNNVLbRbIMXkceJS+zBJBv3d5J0jikEJhEibDh005a70Qluut9L/EIeHdLoMRc6AXjkouIqHKTOmnUncgx6tMO3wfTS+aQAFGq4fpJuQTeLgA+vj6Pa45QebfUx8kyo4y3+KPifkEDSIKNjvPr1EwR9yotTDNPvSdbg2593X14Kxqu7w/hlRHCPvmnLRoGncfrDmIsCW5jG68+K5c2kDM8fkuT2Wn/9k=')}>Dust II</button>
            <button onClick={() => changeBackground('https://preview.redd.it/mirage-map-in-counter-strike-2-was-inspired-by-the-v0-ttgaq0fz0ced1.png?width=640&crop=smart&auto=webp&s=affb422bb2a35b82275ce6d987620a8579b7237c')}>Mirage</button>
            <button onClick={() => changeBackground('https://csgorun.blog/wp-content/uploads/2025/03/images.steamusercontent.jpg')}>Inferno</button>
          </div>
        </div>

        <div className="header-right">
          <div className="stats-badge">⭐ {cards.filter(c => c.isFavorite).length} / {cards.length}</div>
          <button className="add-btn-main" onClick={() => setShowForm(true)}>+ ADD NEW SKIN</button>
        </div>
      </header>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setShowForm(false)}>×</button>
            <AddCardForm onAdd={handleAddCard} />
          </div>
        </div>
      )}

      <CardGrid 
        cards={cards} 
        onDelete={(id) => setCards(cards.filter(c => c.id !== id))} 
        onToggleFavorite={(id) => setCards(cards.map(c => c.id === id ? { ...c, isFavorite: !c.isFavorite } : c))}
        onReorder={setCards}
      />
    </div>
  );
}

export default App;