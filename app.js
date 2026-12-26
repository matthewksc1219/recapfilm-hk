'use strict';
/* 回顧影集 RecapFilm HK v1.2.0 — 原創程式，相片只喺裝置本機處理，冇第三方依賴、冇追蹤。 */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const easeOut=t=>1-Math.pow(1-t,3);

/* ================= i18n ================= */
const I18N={
'zh-Hant':{
 skip:'跳到主要內容',appName:'回顧影集',language:'語言',generalMode:'一般模式',advancedMode:'進階模式',
 privacyStrip:'免費 · 不用註冊 · 沒有廣告 · 相片只留在你的裝置，絕不上傳',
 emptyPreview:'未有相片。加幾張相，或者用示範相片試吓。',scrub:'預覽進度',
 heroTitle:'把相片變成回顧影片',heroLead:'三步完成：加相片 → 揀版型 → 匯出影片。全程喺你部裝置做，唔使帳戶。',
 titleLabel:'影片標題',subtitleLabel:'副題',layoutLabel:'版型',ratioLabel:'比例',
 ratioStory:'直式',ratioSquare:'方形',ratioWide:'橫式',
 stepAddPhotos:'① 加相片',stepExport:'③ 匯出影片',
 autoRecap:'✨ 一鍵自動回顧',autoHint:'自動按日期排序、建議版型同封面相、自動填標題；之後可再改。',
 safeZone:'顯示直版安全區（IG／Threads／Shorts 掣位唔遮主體）',
 photosTitle:'相片',dropTitle:'撳呢度揀相片',dropHint:'可多選；電腦亦可拖放相片入嚟。相片只喺裝置處理，唔會上傳。',
 useDemo:'用示範相片試吓',sortByDate:'按日期排序',clearPhotos:'清除所有相片',undo:'↩ 復原',redo:'↪ 重做',
 sortHint:'排序會用相片檔案日期（讀到 EXIF 拍攝日期就用拍攝日期）；讀唔到可喺進階模式逐張改。位置（GPS）資料唔會匯出。',
 layoutTitle:'版型與設定',yearLabel:'年份',monthLabel:'月份（月曆／日記用）',
 perSecLabel:'每張相秒數',transLabel:'轉場速度',bigTextLabel:'拼字大字（留空用年份）',
 fitLabel:'相片填框方式',fitCover:'填滿（或會裁邊）',fitBlur:'唔裁切（模糊填邊）',fitSolid:'唔裁切（純色填邊）',
 themeLabel:'主題色',layoutNote:'格數會按相片數量自動調整；每種版型有建議張數，唔夠會自動放大格仔，太多會分批輪換顯示。',
 cardsTitle:'標題卡與結尾卡',titleCard:'開頭標題卡（用封面相）',endCard:'結尾卡',endTextLabel:'結尾文字',
 coverHint:'封面相：喺「相片」頁撳 ☆ 揀一張做封面；唔揀就用第一張。',
 exportTitle:'匯出',probeTitle:'匯出前預告（按你部裝置實測）',
 musicTitle:'背景音樂（進階）',musicHint:'可加入你自己嘅音樂檔，只喺裝置混入影片。請確保你有權使用該音樂；本程式唔內置任何音樂。',
 musicPick:'揀音樂檔',musicClear:'移除音樂',musicVol:'音樂音量',musicFade:'音樂淡入淡出',
 exportVideo:'匯出影片',exportCover:'匯出封面 PNG',cancel:'取消匯出',resultTitle:'完成',
 download:'下載影片',share:'分享',a11yTitle:'易用設定',largeText:'大字體',highContrast:'高對比',
 reduceMotion:'減少動畫（預覽唔自動播放）',privacyTitle:'私隱與資料',
 privacyBody:'相片同音樂只喺你部裝置處理，唔上傳、唔追蹤、冇廣告、唔使註冊。設定（語言、模式、標題等）只存喺裝置；相片唔會長期儲存，重新整理頁面就會清走（除非你開啟草稿自動儲存）。',
 draftSave:'自動儲存草稿到本機（包括相片，只存呢部裝置）',
 draftHint:'預設關閉。開啟後相片會存入瀏覽器本機資料庫方便下次繼續；隨時可用下面按鈕一鍵清除。位置（GPS）資料永遠唔會匯出。',
 clearData:'清除本機設定與相片',installHint:'提示：喺瀏覽器選單揀「加到主畫面」，就可以好似 App 咁全屏開啟，基本版面可離線使用。',
 navPreview:'預覽',navPhotos:'相片',navLayout:'版型',navPoster:'海報',navStory:'故事',navExport:'匯出',
 stepPoster:'做回顧海報',posterTitle:'回顧海報',
 posterLead:'三步完成：① 揀場合 → ② 揀相 → ③ 生成海報。可以列印、貼 IG，或者紀念日送俾人。',
 occasionLabel:'① 場合',occNamesLabel:'主角名字（例如：阿明 ♥ 阿欣）',occDateLabel:'紀念日期（開始嗰日）',
 blessingLabel:'一句祝福語',posterStepPhotos:'② 揀相片',posterAuto:'③ ✨ 一鍵生成海報',
 posterAutoHint:'按場合同相片數量自動揀版型、填好標題；之後可再改。',
 posterLayoutLabel:'海報版型',posterSizeLabel:'海報尺寸',
 posterPrintHint:'列印建議：A4 用 PDF 匯出，列印時揀「實際大小／100%」；相紙或厚身紙效果更好。IG 直版 4:5、限時動態 9:16、方形 1:1 適合社交平台。',
 posterTitleLabel:'海報標題（同影片共用）',posterMarginLabel:'邊框留白',
 posterBorderLabel:'顯示邊框線',posterDatesLabel:'顯示相片日期',
 exportPosterPng:'匯出海報 PNG（高清）',exportPosterPdf:'匯出海報 PDF（列印用）',
 sharePoster:'分享海報',exportBoth:'一鍵出影片＋海報',
 occasions:{recap:'年度回顧',wedding:'結婚紀念日',dating:'拍拖紀念日',birthday:'生日',baby:'BB 滿月／百日',graduation:'畢業',retirement:'退休',work:'入職周年',church:'教會／機構周年',custom:'自訂'},
 posterNames:{year12:'全年 12 個月',collage:'大相拼貼',mosaic:'照片拼字',diary:'格子日記'},
 posterHints:{year12:'每月一格代表相，一頁睇晒全年',collage:'封面大相＋小相格，紀念日最啱',mosaic:'年份大字入面拼滿相片',diary:'日期＋一句說話，似手帳一頁'},
 posterSizes:{a4p:'A4 直版（列印）',a4l:'A4 橫版（列印）',ig45:'IG 直版 4:5',story:'限時動態 9:16',square:'方形 1:1'},
 blessings:{
  recap:['呢一年，謝謝有你哋','把美好時刻，留低慢慢睇','新一年，繼續一齊行'],
  wedding:['願往後每一年，都有彼此陪伴','日子平淡，心意不減','年年今日，都笑得咁甜'],
  dating:['同你一齊，普通日子都發光','謝謝你，陪我行到今日','往後嘅路，繼續拖住手行'],
  birthday:['生日快樂，願望成真','新一歲，健康快樂','願你被愛包圍，日日開心'],
  baby:['歡迎你嚟到呢個世界','健康快樂，慢慢長大','你係我哋最好嘅禮物'],
  graduation:['畢業快樂，前程似錦','帶住夢想，勇敢出發','呢一頁完結，下一頁更精彩'],
  retirement:['榮休快樂，享受生活','謝謝你多年嘅付出','新一章，慢慢享受'],
  work:['多謝你嘅努力同堅持','周年快樂，繼續發光','同行嘅日子，值得紀念'],
  church:['感恩同行，恩典滿滿','周年快樂，繼續祝福更多人','謝謝每一位同行者'],
  custom:['值得紀念嘅一日','謝謝你哋，陪我走到今日','把呢一刻，留低慢慢睇']},
 occYears:y=>`${y} 周年`,occYearNo:y=>`第 ${y} 年`,occTogether:d=>`相伴 ${d} 日`,
 occDays:d=>`第 ${d} 日`,occCountdown:d=>`仲有 ${d} 日`,occAge:y=>`${y} 歲生日快樂`,
 occFullMonth:'滿月快樂',occHundred:'百日快樂',occGradYear:y=>`${y} 畢業快樂`,
 occSince:d=>`由 ${d} 開始`,occHintNone:'填紀念日期，就會自動計周年同相伴日數。',
 posterAutoDone:'海報已生成：版型同標題已自動填好',
 posterPngDone:(s,d)=>`海報 PNG 已下載（${d}，${s}）`,posterPdfDone:s=>`海報 PDF 已下載（${s}）`,
 posterFail:'海報生成失敗。請試吓細一級尺寸，或者減少相片再試。',
 posterPreviewLabel:'回顧海報預覽',posterSizeInfo:(n,d)=>`${n} · 匯出 ${d}`,
 bothDone:'海報已下載，影片匯出中…',
 storyTitle:'影片故事書（配音版）',
 storyLead:'封面 → 逐頁翻頁 → 結尾頁；每頁相片加故事文字，可以逐頁自己錄音配音，匯出影片連字幕。',
 storyTtsNote:'配音說明：逐頁錄音會真正入到匯出影片；文字轉語音只作預覽朗讀（瀏覽器錄唔入匯出），匯出要有聲請用錄音。廣東話朗讀聲線待人耳終驗，唔好信語言標示。',
 storySourceLabel:'故事來源',storySources:{photos:'相片故事書',script:'劇本／小說故事書'},
 storyTemplateLabel:'範本',
 storyTemplates:{anniversary:'紀念日',birthday:'生日',child:'兒童成長',travel:'家庭旅行',church:'教會活動',school:'學年回顧'},
 scriptLabel:'劇本／小說／故事文字（貼上）',scriptPh:'貼上你嘅劇本、小說或故事大綱…',
 scriptUpload:'上載 .txt 文字檔',scriptSample:'用原創短故事試吓',
 scriptFileNote:'Word／PDF 暫時解析唔到，請複製文字貼上（後備方法）。文字只留喺裝置，唔上傳。',
 episodeLabel:'每集長度（長篇自動分集）',audienceLabel:'受眾年齡',
 audiences:{child:'兒童（大字短句）',family:'家庭',teen:'青少年',adult:'成人'},
 artStyleLabel:'畫風（本機範本圖形）',
 artStyles:{picture:'兒童繪本',watercolor:'水彩',anime:'日系動漫',film:'電影感',chibi:'Q 版',photo:'相片優先'},
 artStyleNote:'揀畫風用原創範本圖形呈現；揀「相片優先」用你嘅相片，逐頁亦可換相。範本圖形唔係 AI 生成圖，效果有限，誠實標示。',
 charactersLabel:'角色設定表（名字／外貌描述，保持一致性提示）',
 byokTitle:'AI 生成插圖（進階，介面預留）',
 byokNote:'暫時未接任何 AI 供應商，唔會傳送任何文字或相片。將來接通時：Key 只存裝置、傳送前逐次確認、無 Key 照用本機範本圖形。',
 byokKeyLabel:'API Key（只存呢部裝置，唔匯出）',byokConfirm:'傳送文字去 AI 前要我逐次確認',
 copyrightNote:'版權提示：請只用原創、已獲授權或公版作品；公開發布前請再確認權利。',
 storyDraft:'✨ 一鍵生成故事書草稿',
 storyDraftHint:'相片模式只用你嘅日期同說明寫文字，唔捏造人物事實；劇本模式按段落／對白／長度本機拆頁，唔扮 AI 理解。之後逐頁可改。',
 ttsLangLabel:'朗讀預覽語言',storyEpisodeLabel:'匯出邊一集',flipSound:'翻頁聲（原創合成音效）',
 storyMusicNote:'背景音樂：喺「匯出」頁加入你自己嘅音樂，旁白時會自動降低音量（ducking）。',
 wholeAudio:'上載整段旁白錄音（自動分頁）',storyPagesTitle:'逐頁編輯（文字／配音）',
 exportStoryVideo:'匯出故事書影片',exportStoryPdf:'匯出可列印故事書 PDF',
 exportSrt:'匯出字幕 .srt',exportScript:'下載旁白稿',exportStoryCover:'匯出封面／縮圖',
 storyPage:(i,n)=>`第 ${i} 頁／共 ${n} 頁`,storyCover:'封面',storyEnd:'結尾頁',
 pageTextPh:'呢頁故事文字（1–3 句）',pageTitlePh:'呢頁標題（可留空）',
 recStart:'🎙 錄音',recStop:'⏹ 停',recPlay:'▶ 聽錄音',recDelete:'刪錄音',recNone:'未錄音',
 ttsPreview:'🔊 朗讀預覽',pageDur:'停留秒數（0＝自動）',pagePhoto:'呢頁相片',styleGraphic:'範本圖形',
 storyDraftDone:n=>`故事書草稿完成：共 ${n} 頁，逐頁可以改文字同錄音`,
 storyNeedPages:'請先一鍵生成草稿，或者加相片／貼上故事文字',
 scriptNeedText:'請先貼上故事文字，或者用原創短故事試吓',
 recFail:'錄音唔成功。請檢查咪高風權限，或者上載錄音檔。',
 recDone:d=>`已錄音（${d} 秒）`,wholeAudioDone:n=>`整段旁白已分到 ${n} 頁`,
 storyPdfDone:s=>`故事書 PDF 已下載（${s}）`,srtDone:'字幕 .srt 已下載',
 scriptDone:'旁白稿已下載',storyCoverDone:'封面／縮圖 PNG 已下載',
 episodeAll:'全本',episodeNo:n=>`第 ${n} 集`,
 templateOpen:{anniversary:'呢一日，值得慢慢回味。',birthday:'生日快樂，呢一年嘅笑容都喺呢度。',
  child:'慢慢長大嘅日子，一頁一頁留低。',travel:'一家人嘅旅程，由呢度開始。',
  church:'感恩同行，記低呢段日子。',school:'呢一學年，學到好多嘢。'},
 templatePage:(date,cap)=>cap?cap:(date?`${date}，值得紀念嘅一頁。`:'值得紀念嘅一頁。'),
 sampleStoryTitle:'小燈與海邊的信',
 sampleStory:'第一章 海邊的燈塔\n小燈住喺海邊一間小屋，每晚都會望住遠處嘅燈塔。「燈塔爺爺，今晚你會唔會眨眼？」佢細細聲問。\n\n有一晚，海面好靜，燈塔嘅光一閃一閃，好似同小燈講：「我喺度。」小燈笑住瞓着咗。\n\n第二章 一封信\n第二朝，門口有一封信，係住喺遠方嘅婆婆寄嚟。婆婆寫：「下星期，我返嚟同你睇海。」\n\n小燈開心到跳起，佢決定畫一幅畫送俾婆婆。畫入面有燈塔、有海，仲有兩個手拖手嘅人。\n\n一個星期後，婆婆真係返嚟喇。兩婆孫坐喺海邊，燈塔嘅光輕輕掃過海面。「婆婆，燈塔今晚眨眼呀。」小燈話。婆婆笑住答：「因為佢都好開心。」',
 months:['一月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月'],
 weekdays:['日','一','二','三','四','五','六'],
 layoutNames:{calendar:'月曆',mosaic:'照片拼字',diary:'格子日記',floating:'漂浮照片',flip:'翻頁'},
 layoutHints:{calendar:'月份標題＋日期格相片，建議 7–31 張',mosaic:'大字入面拼滿相片，建議 9–30 張',diary:'日期格＋一句說明，建議 4–12 張',floating:'相片漂浮入場＋年份大字，建議 5–12 張',flip:'相簿逐頁翻＋年份轉場，建議 4–20 張'},
 defaultTitle:'我嘅回顧',defaultSubtitle:'把美好時刻，留低慢慢睇',defaultEnd:'多謝觀看 · 下年見',
 demoNames:['海邊日落','山景','城市夜景','花園','湖畔','星空','秋葉','雪山'],
 demoCaptions:['海邊散步','行山好天氣','城市燈火','花開嘅日子','湖邊野餐','抬頭見星','秋天嘅顏色','雪山遠望'],
 photoCount:n=>`而家有 ${n} 張相片`,noPhotos:'未有相片',addedPhotos:n=>`已加入 ${n} 張相片`,
 heicFail:n=>`有 ${n} 張相片開唔到（可能係 HEIC 格式，呢部裝置瀏覽器唔支援）。請喺相簿分享時揀「最相容」轉做 JPG 再試。`,
 genericFail:n=>`有 ${n} 個檔案開唔到，已略過。`,demoLoaded:'已載入示範相片（原創圖案，唔係真相）',
 sortedDone:'已按日期排序',autoDone:'一鍵自動回顧完成：已排序、揀好版型同封面相',
 autoNeedPhotos:'請先加相片，或者用示範相片試吓',
 coverSet:'已設為封面相',deleted:'已刪除相片',cleared:'已清除',
 moveUp:'上移',moveDown:'下移',del:'刪除',setCover:'設為封面相',captionPh:'一句說明（可留空）',dateLabel:'日期',
 probeFormat:f=>`格式：${f}`,probeRes:r=>`解像度：${r}`,probeDur:d=>`預計長度：約 ${d} 秒`,
 probeSize:s=>`預計檔案大小：約 ${s}（實際以匯出為準）`,probeMusicNone:'音樂：未加入（無音樂都匯出到）',
 probeMusicOk:d=>`音樂：已加入，長 ${d} 秒，夠長`,probeMusicShort:(d,v)=>`音樂：長 ${d} 秒，短過影片 ${v} 秒，會自動循環播放`,
 probeNoRec:'呢部裝置瀏覽器唔支援錄製影片，仍可匯出封面 PNG；請試用最新版 Chrome／Safari。',
 exporting:p=>`匯出中… ${p}%（請唔好關閉頁面）`,exportDone:(f,s)=>`匯出完成：${f}，${s}`,
 exportFail:'匯出失敗。你可以：減少相片數量、降低每張秒數，或者改用封面 PNG。',
 exportCancelled:'已取消匯出',coverDone:'封面 PNG 已下載',shareFail:'呢部裝置唔支援直接分享檔案，已改為下載。',
 musicLoaded:(n,d)=>`已加入音樂：${n}（${d} 秒）`,musicFail:'音樂檔讀唔到，請試 MP3／M4A／WAV。',
 dataCleared:'已清除本機設定、草稿與相片',draftSaved:'草稿已儲存到本機',draftLoaded:n=>`已還原上次草稿（${n} 張相片）`,
 updateReady:'有新版本，重新整理頁面即可更新。',play:'播放',pause:'暫停',
 estMB:mb=>`${mb} MB`,recapWord:'回顧',
},
'zh-Hans':{
 skip:'跳到主要内容',appName:'回顾影集',language:'语言',generalMode:'一般模式',advancedMode:'进阶模式',
 privacyStrip:'免费 · 不用注册 · 没有广告 · 照片只留在你的设备，绝不上传',
 emptyPreview:'还没有照片。加几张照片，或者用示范照片试试。',scrub:'预览进度',
 heroTitle:'把照片变成回顾影片',heroLead:'三步完成：加照片 → 选版型 → 导出影片。全程在你的设备上完成，不用账户。',
 titleLabel:'影片标题',subtitleLabel:'副题',layoutLabel:'版型',ratioLabel:'比例',
 ratioStory:'直式',ratioSquare:'方形',ratioWide:'横式',
 stepAddPhotos:'① 加照片',stepExport:'③ 导出影片',
 autoRecap:'✨ 一键自动回顾',autoHint:'自动按日期排序、建议版型和封面照、自动填标题；之后可再改。',
 safeZone:'显示直版安全区（IG／Threads／Shorts 按钮不遮主体）',
 photosTitle:'照片',dropTitle:'点这里选照片',dropHint:'可多选；电脑也可拖放照片进来。照片只在设备处理，不会上传。',
 useDemo:'用示范照片试试',sortByDate:'按日期排序',clearPhotos:'清除所有照片',undo:'↩ 撤销',redo:'↪ 重做',
 sortHint:'排序会用照片文件日期（读到 EXIF 拍摄日期就用拍摄日期）；读不到可在进阶模式逐张改。位置（GPS）资料不会导出。',
 layoutTitle:'版型与设置',yearLabel:'年份',monthLabel:'月份（月历／日记用）',
 perSecLabel:'每张照片秒数',transLabel:'转场速度',bigTextLabel:'拼字大字（留空用年份）',
 fitLabel:'照片填框方式',fitCover:'填满（可能裁边）',fitBlur:'不裁切（模糊填边）',fitSolid:'不裁切（纯色填边）',
 themeLabel:'主题色',layoutNote:'格数会按照片数量自动调整；每种版型有建议张数，不够会自动放大格子，太多会分批轮换显示。',
 cardsTitle:'标题卡与结尾卡',titleCard:'开头标题卡（用封面照）',endCard:'结尾卡',endTextLabel:'结尾文字',
 coverHint:'封面照：在「照片」页点 ☆ 选一张做封面；不选就用第一张。',
 exportTitle:'导出',probeTitle:'导出前预告（按你的设备实测）',
 musicTitle:'背景音乐（进阶）',musicHint:'可加入你自己的音乐文件，只在设备混入影片。请确保你有权使用该音乐；本程序不内置任何音乐。',
 musicPick:'选音乐文件',musicClear:'移除音乐',musicVol:'音乐音量',musicFade:'音乐淡入淡出',
 exportVideo:'导出影片',exportCover:'导出封面 PNG',cancel:'取消导出',resultTitle:'完成',
 download:'下载影片',share:'分享',a11yTitle:'易用设置',largeText:'大字体',highContrast:'高对比',
 reduceMotion:'减少动画（预览不自动播放）',privacyTitle:'隐私与资料',
 privacyBody:'照片和音乐只在你的设备处理，不上传、不追踪、没有广告、不用注册。设置（语言、模式、标题等）只存在设备；照片不会长期储存，刷新页面就会清走（除非你开启草稿自动储存）。',
 draftSave:'自动储存草稿到本机（包括照片，只存这部设备）',
 draftHint:'默认关闭。开启后照片会存入浏览器本机数据库方便下次继续；随时可用下面按钮一键清除。位置（GPS）资料永远不会导出。',
 clearData:'清除本机设置与照片',installHint:'提示：在浏览器菜单选「加到主画面」，就可以像 App 一样全屏开启，基本版面可离线使用。',
 navPreview:'预览',navPhotos:'照片',navLayout:'版型',navPoster:'海报',navStory:'故事',navExport:'导出',
 stepPoster:'做回顾海报',posterTitle:'回顾海报',
 posterLead:'三步完成：① 选场合 → ② 选照片 → ③ 生成海报。可以打印、贴 IG，或者纪念日送给人。',
 occasionLabel:'① 场合',occNamesLabel:'主角名字（例如：阿明 ♥ 阿欣）',occDateLabel:'纪念日期（开始那天）',
 blessingLabel:'一句祝福语',posterStepPhotos:'② 选照片',posterAuto:'③ ✨ 一键生成海报',
 posterAutoHint:'按场合和照片数量自动选版型、填好标题；之后可再改。',
 posterLayoutLabel:'海报版型',posterSizeLabel:'海报尺寸',
 posterPrintHint:'打印建议：A4 用 PDF 导出，打印时选「实际大小／100%」；相纸或厚纸效果更好。IG 直版 4:5、限时动态 9:16、方形 1:1 适合社交平台。',
 posterTitleLabel:'海报标题（和影片共用）',posterMarginLabel:'边框留白',
 posterBorderLabel:'显示边框线',posterDatesLabel:'显示照片日期',
 exportPosterPng:'导出海报 PNG（高清）',exportPosterPdf:'导出海报 PDF（打印用）',
 sharePoster:'分享海报',exportBoth:'一键出影片＋海报',
 occasions:{recap:'年度回顾',wedding:'结婚纪念日',dating:'恋爱纪念日',birthday:'生日',baby:'宝宝满月／百日',graduation:'毕业',retirement:'退休',work:'入职周年',church:'教会／机构周年',custom:'自定义'},
 posterNames:{year12:'全年 12 个月',collage:'大图拼贴',mosaic:'照片拼字',diary:'格子日记'},
 posterHints:{year12:'每月一格代表照，一页看完整年',collage:'封面大图＋小图格，纪念日最适合',mosaic:'年份大字里面拼满照片',diary:'日期＋一句话，像手账一页'},
 posterSizes:{a4p:'A4 直版（打印）',a4l:'A4 横版（打印）',ig45:'IG 直版 4:5',story:'限时动态 9:16',square:'方形 1:1'},
 blessings:{
  recap:['这一年，谢谢有你们','把美好时刻，留下来慢慢看','新一年，继续一起走'],
  wedding:['愿往后每一年，都有彼此陪伴','日子平淡，心意不减','年年今日，都笑得这么甜'],
  dating:['和你一起，普通日子都发光','谢谢你，陪我走到今天','往后的路，继续牵着手走'],
  birthday:['生日快乐，愿望成真','新一岁，健康快乐','愿你被爱包围，天天开心'],
  baby:['欢迎你来到这个世界','健康快乐，慢慢长大','你是我最好的礼物'],
  graduation:['毕业快乐，前程似锦','带着梦想，勇敢出发','这一页结束，下一页更精彩'],
  retirement:['荣休快乐，享受生活','谢谢你多年的付出','新一章，慢慢享受'],
  work:['谢谢你的努力和坚持','周年快乐，继续发光','同行的日子，值得纪念'],
  church:['感恩同行，恩典满满','周年快乐，继续祝福更多人','谢谢每一位同行者'],
  custom:['值得纪念的一天','谢谢你们，陪我走到今天','把这一刻，留下来慢慢看']},
 occYears:y=>`${y} 周年`,occYearNo:y=>`第 ${y} 年`,occTogether:d=>`相伴 ${d} 天`,
 occDays:d=>`第 ${d} 天`,occCountdown:d=>`还有 ${d} 天`,occAge:y=>`${y} 岁生日快乐`,
 occFullMonth:'满月快乐',occHundred:'百日快乐',occGradYear:y=>`${y} 毕业快乐`,
 occSince:d=>`由 ${d} 开始`,occHintNone:'填纪念日期，就会自动计算周年和相伴天数。',
 posterAutoDone:'海报已生成：版型和标题已自动填好',
 posterPngDone:(s,d)=>`海报 PNG 已下载（${d}，${s}）`,posterPdfDone:s=>`海报 PDF 已下载（${s}）`,
 posterFail:'海报生成失败。请试小一号尺寸，或者减少照片再试。',
 posterPreviewLabel:'回顾海报预览',posterSizeInfo:(n,d)=>`${n} · 导出 ${d}`,
 bothDone:'海报已下载，影片导出中…',
 storyTitle:'影片故事书（配音版）',
 storyLead:'封面 → 逐页翻页 → 结尾页；每页照片加故事文字，可以逐页自己录音配音，导出影片连字幕。',
 storyTtsNote:'配音说明：逐页录音会真正进入导出影片；文字转语音只作预览朗读（浏览器录不进导出），导出要有声请用录音。粤语朗读声线待人耳终验，不要信语言标示。',
 storySourceLabel:'故事来源',storySources:{photos:'照片故事书',script:'剧本／小说故事书'},
 storyTemplateLabel:'范本',
 storyTemplates:{anniversary:'纪念日',birthday:'生日',child:'儿童成长',travel:'家庭旅行',church:'教会活动',school:'学年回顾'},
 scriptLabel:'剧本／小说／故事文字（贴上）',scriptPh:'贴上你的剧本、小说或故事大纲…',
 scriptUpload:'上传 .txt 文字文件',scriptSample:'用原创短故事试试',
 scriptFileNote:'Word／PDF 暂时解析不到，请复制文字贴上（后备方法）。文字只留在设备，不上传。',
 episodeLabel:'每集长度（长篇自动分集）',audienceLabel:'受众年龄',
 audiences:{child:'儿童（大字短句）',family:'家庭',teen:'青少年',adult:'成人'},
 artStyleLabel:'画风（本机范本图形）',
 artStyles:{picture:'儿童绘本',watercolor:'水彩',anime:'日系动漫',film:'电影感',chibi:'Q 版',photo:'照片优先'},
 artStyleNote:'选画风用原创范本图形呈现；选「照片优先」用你的照片，逐页也可换照片。范本图形不是 AI 生成图，效果有限，诚实标示。',
 charactersLabel:'角色设定表（名字／外貌描述，保持一致性提示）',
 byokTitle:'AI 生成插图（进阶，界面预留）',
 byokNote:'暂时未接任何 AI 供应商，不会传送任何文字或照片。将来接通时：Key 只存设备、传送前逐次确认、无 Key 照用本机范本图形。',
 byokKeyLabel:'API Key（只存这部设备，不导出）',byokConfirm:'传送文字去 AI 前要我逐次确认',
 copyrightNote:'版权提示：请只用原创、已获授权或公版作品；公开发布前请再确认权利。',
 storyDraft:'✨ 一键生成故事书草稿',
 storyDraftHint:'照片模式只用你的日期和说明写文字，不捏造人物事实；剧本模式按段落／对白／长度本机拆页，不装 AI 理解。之后逐页可改。',
 ttsLangLabel:'朗读预览语言',storyEpisodeLabel:'导出哪一集',flipSound:'翻页声（原创合成音效）',
 storyMusicNote:'背景音乐：在「导出」页加入你自己的音乐，旁白时会自动降低音量（ducking）。',
 wholeAudio:'上传整段旁白录音（自动分页）',storyPagesTitle:'逐页编辑（文字／配音）',
 exportStoryVideo:'导出故事书影片',exportStoryPdf:'导出可打印故事书 PDF',
 exportSrt:'导出字幕 .srt',exportScript:'下载旁白稿',exportStoryCover:'导出封面／缩图',
 storyPage:(i,n)=>`第 ${i} 页／共 ${n} 页`,storyCover:'封面',storyEnd:'结尾页',
 pageTextPh:'这页故事文字（1–3 句）',pageTitlePh:'这页标题（可留空）',
 recStart:'🎙 录音',recStop:'⏹ 停',recPlay:'▶ 听录音',recDelete:'删录音',recNone:'未录音',
 ttsPreview:'🔊 朗读预览',pageDur:'停留秒数（0＝自动）',pagePhoto:'这页照片',styleGraphic:'范本图形',
 storyDraftDone:n=>`故事书草稿完成：共 ${n} 页，逐页可以改文字和录音`,
 storyNeedPages:'请先一键生成草稿，或者加照片／贴上故事文字',
 scriptNeedText:'请先贴上故事文字，或者用原创短故事试试',
 recFail:'录音不成功。请检查麦克风权限，或者上传录音文件。',
 recDone:d=>`已录音（${d} 秒）`,wholeAudioDone:n=>`整段旁白已分到 ${n} 页`,
 storyPdfDone:s=>`故事书 PDF 已下载（${s}）`,srtDone:'字幕 .srt 已下载',
 scriptDone:'旁白稿已下载',storyCoverDone:'封面／缩图 PNG 已下载',
 episodeAll:'全本',episodeNo:n=>`第 ${n} 集`,
 templateOpen:{anniversary:'这一天，值得慢慢回味。',birthday:'生日快乐，这一年的笑容都在这里。',
  child:'慢慢长大的日子，一页一页留下来。',travel:'一家人的旅程，由这里开始。',
  church:'感恩同行，记下这段日子。',school:'这一学年，学到很多东西。'},
 templatePage:(date,cap)=>cap?cap:(date?`${date}，值得纪念的一页。`:'值得纪念的一页。'),
 sampleStoryTitle:'小灯与海边的信',
 sampleStory:'第一章 海边的灯塔\n小灯住在海边一间小屋，每晚都会望着远处的灯塔。「灯塔爷爷，今晚你会不会眨眼？」她小声问。\n\n有一晚，海面很静，灯塔的光一闪一闪，好像对小灯说：「我在这里。」小灯笑着睡着了。\n\n第二章 一封信\n第二天早上，门口有一封信，是住在远方的婆婆寄来的。婆婆写：「下星期，我回来和你看海。」\n\n小灯开心地跳起来，她决定画一幅画送给婆婆。画里面有灯塔、有海，还有两个手牵手的人。\n\n一个星期后，婆婆真的回来了。两婆孙坐在海边，灯塔的光轻轻扫过海面。「婆婆，灯塔今晚眨眼呀。」小灯说。婆婆笑着答：「因为它也很开心。」',
 months:['一月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月'],
 weekdays:['日','一','二','三','四','五','六'],
 layoutNames:{calendar:'月历',mosaic:'照片拼字',diary:'格子日记',floating:'漂浮照片',flip:'翻页'},
 layoutHints:{calendar:'月份标题＋日期格照片，建议 7–31 张',mosaic:'大字里面拼满照片，建议 9–30 张',diary:'日期格＋一句说明，建议 4–12 张',floating:'照片漂浮入场＋年份大字，建议 5–12 张',flip:'相簿逐页翻＋年份转场，建议 4–20 张'},
 defaultTitle:'我的回顾',defaultSubtitle:'把美好时刻，留下来慢慢看',defaultEnd:'谢谢观看 · 明年见',
 demoNames:['海边日落','山景','城市夜景','花园','湖畔','星空','秋叶','雪山'],
 demoCaptions:['海边散步','行山好天气','城市灯火','花开的日子','湖边野餐','抬头见星','秋天的颜色','雪山远望'],
 photoCount:n=>`现在有 ${n} 张照片`,noPhotos:'还没有照片',addedPhotos:n=>`已加入 ${n} 张照片`,
 heicFail:n=>`有 ${n} 张照片打不开（可能是 HEIC 格式，这部设备浏览器不支持）。请在相簿分享时选「最兼容」转成 JPG 再试。`,
 genericFail:n=>`有 ${n} 个文件打不开，已略过。`,demoLoaded:'已载入示范照片（原创图案，不是真照片）',
 sortedDone:'已按日期排序',autoDone:'一键自动回顾完成：已排序、选好版型和封面照',
 autoNeedPhotos:'请先加照片，或者用示范照片试试',
 coverSet:'已设为封面照',deleted:'已删除照片',cleared:'已清除',
 moveUp:'上移',moveDown:'下移',del:'删除',setCover:'设为封面照',captionPh:'一句说明（可留空）',dateLabel:'日期',
 probeFormat:f=>`格式：${f}`,probeRes:r=>`分辨率：${r}`,probeDur:d=>`预计长度：约 ${d} 秒`,
 probeSize:s=>`预计文件大小：约 ${s}（实际以导出为准）`,probeMusicNone:'音乐：未加入（无音乐也能导出）',
 probeMusicOk:d=>`音乐：已加入，长 ${d} 秒，够长`,probeMusicShort:(d,v)=>`音乐：长 ${d} 秒，短过影片 ${v} 秒，会自动循环播放`,
 probeNoRec:'这部设备浏览器不支持录制影片，仍可导出封面 PNG；请试用最新版 Chrome／Safari。',
 exporting:p=>`导出中… ${p}%（请不要关闭页面）`,exportDone:(f,s)=>`导出完成：${f}，${s}`,
 exportFail:'导出失败。你可以：减少照片数量、降低每张秒数，或者改用封面 PNG。',
 exportCancelled:'已取消导出',coverDone:'封面 PNG 已下载',shareFail:'这部设备不支持直接分享文件，已改为下载。',
 musicLoaded:(n,d)=>`已加入音乐：${n}（${d} 秒）`,musicFail:'音乐文件读不到，请试 MP3／M4A／WAV。',
 dataCleared:'已清除本机设置、草稿与照片',draftSaved:'草稿已储存到本机',draftLoaded:n=>`已还原上次草稿（${n} 张照片）`,
 updateReady:'有新版本，刷新页面即可更新。',play:'播放',pause:'暂停',
 estMB:mb=>`${mb} MB`,recapWord:'回顾',
},
en:{
 skip:'Skip to main content',appName:'RecapFilm',language:'Language',generalMode:'Simple mode',advancedMode:'Advanced mode',
 privacyStrip:'Free · No sign-up · No ads · Photos stay on your device, never uploaded',
 emptyPreview:'No photos yet. Add some photos, or try the demo photos.',scrub:'Preview progress',
 heroTitle:'Turn photos into a recap video',heroLead:'Three steps: add photos → pick a layout → export. Everything happens on your device, no account needed.',
 titleLabel:'Video title',subtitleLabel:'Subtitle',layoutLabel:'Layout',ratioLabel:'Aspect ratio',
 ratioStory:'Portrait',ratioSquare:'Square',ratioWide:'Landscape',
 stepAddPhotos:'① Add photos',stepExport:'③ Export video',
 autoRecap:'✨ One-tap auto recap',autoHint:'Sorts by date, suggests a layout and cover photo, fills in a title. You can change everything after.',
 safeZone:'Show portrait safe zone (IG / Threads / Shorts buttons)',
 photosTitle:'Photos',dropTitle:'Tap here to choose photos',dropHint:'Select multiple; on desktop you can also drag & drop. Photos are processed on-device only.',
 useDemo:'Try demo photos',sortByDate:'Sort by date',clearPhotos:'Clear all photos',undo:'↩ Undo',redo:'↪ Redo',
 sortHint:'Sorting uses the file date (EXIF capture date when readable); edit per photo in Advanced mode. Location (GPS) data is never exported.',
 layoutTitle:'Layouts & settings',yearLabel:'Year',monthLabel:'Month (calendar / diary)',
 perSecLabel:'Seconds per photo',transLabel:'Transition speed',bigTextLabel:'Mosaic big text (blank = year)',
 fitLabel:'Photo fit',fitCover:'Fill (may crop)',fitBlur:'No crop (blurred edges)',fitSolid:'No crop (solid edges)',
 themeLabel:'Theme colour',layoutNote:'Grid size adapts to photo count; each layout shows a suggested count. Fewer photos get bigger cells, extra photos rotate in batches.',
 cardsTitle:'Title & end cards',titleCard:'Opening title card (cover photo)',endCard:'End card',endTextLabel:'End card text',
 coverHint:'Cover photo: tap ☆ on the Photos tab; otherwise the first photo is used.',
 exportTitle:'Export',probeTitle:'Before you export (checked on your device)',
 musicTitle:'Background music (advanced)',musicHint:'Add your own music file; it is mixed in on-device only. Make sure you have the right to use it. No music is bundled.',
 musicPick:'Choose music file',musicClear:'Remove music',musicVol:'Music volume',musicFade:'Fade music in & out',
 exportVideo:'Export video',exportCover:'Export cover PNG',cancel:'Cancel export',resultTitle:'Done',
 download:'Download video',share:'Share',a11yTitle:'Accessibility',largeText:'Large text',highContrast:'High contrast',
 reduceMotion:'Reduce motion (no auto-play preview)',privacyTitle:'Privacy & data',
 privacyBody:'Photos and music are processed only on your device: no upload, no tracking, no ads, no sign-up. Settings stay on-device; photos are not stored long-term and are cleared on refresh (unless you turn on draft autosave).',
 draftSave:'Autosave draft on this device (including photos)',
 draftHint:'Off by default. When on, photos are stored in the browser database on this device so you can continue later; clear anytime below. Location (GPS) data is never exported.',
 clearData:'Clear local settings & photos',installHint:'Tip: choose “Add to Home Screen” in your browser menu to open full-screen like an app; the basic interface works offline.',
 navPreview:'Preview',navPhotos:'Photos',navLayout:'Layouts',navPoster:'Poster',navStory:'Story',navExport:'Export',
 stepPoster:'Make a poster',posterTitle:'Recap poster',
 posterLead:'Three steps: ① pick an occasion → ② pick photos → ③ make the poster. Print it, post it, or gift it on an anniversary.',
 occasionLabel:'① Occasion',occNamesLabel:'Names (e.g. Ming ♥ Yan)',occDateLabel:'Anniversary date (the day it began)',
 blessingLabel:'A blessing line',posterStepPhotos:'② Pick photos',posterAuto:'③ ✨ Make my poster',
 posterAutoHint:'Picks a layout and fills the title from the occasion and photo count. Change anything after.',
 posterLayoutLabel:'Poster layout',posterSizeLabel:'Poster size',
 posterPrintHint:'Printing tip: export A4 as PDF and print at “Actual size / 100%”; photo or thick paper looks best. IG 4:5, Stories 9:16 and square 1:1 suit social posts.',
 posterTitleLabel:'Poster title (shared with video)',posterMarginLabel:'Margin',
 posterBorderLabel:'Show border frame',posterDatesLabel:'Show photo dates',
 exportPosterPng:'Export poster PNG (hi-res)',exportPosterPdf:'Export poster PDF (for print)',
 sharePoster:'Share poster',exportBoth:'Video + poster in one tap',
 occasions:{recap:'Year in review',wedding:'Wedding anniversary',dating:'Dating anniversary',birthday:'Birthday',baby:'Baby 1 month / 100 days',graduation:'Graduation',retirement:'Retirement',work:'Work anniversary',church:'Church / org anniversary',custom:'Custom'},
 posterNames:{year12:'12 Months',collage:'Big-photo collage',mosaic:'Photo mosaic text',diary:'Grid diary'},
 posterHints:{year12:'One photo per month, the whole year on a page',collage:'Big cover photo + small grid, great for anniversaries',mosaic:'Big year filled with photos',diary:'Dates + one-liners, like a journal page'},
 posterSizes:{a4p:'A4 portrait (print)',a4l:'A4 landscape (print)',ig45:'IG portrait 4:5',story:'Stories 9:16',square:'Square 1:1'},
 blessings:{
  recap:['Thank you for this year','Keep the good moments','Into the new year, together'],
  wedding:['May every year ahead be side by side','Ordinary days, undiminished love','Smiling like this, every year'],
  dating:['With you, ordinary days glow','Thank you for walking with me','Hand in hand, onward'],
  birthday:['Happy birthday, wishes come true','A healthy, happy new year of you','Surrounded by love, every day'],
  baby:['Welcome to the world','Grow healthy and happy','You are our best gift'],
  graduation:['Happy graduation, bright future ahead','Take your dreams and go bravely','This chapter ends, the next shines'],
  retirement:['Happy retirement, enjoy life','Thank you for years of dedication','A new chapter to savour'],
  work:['Thank you for your hard work','Happy anniversary, keep shining','Days together worth remembering'],
  church:['Grateful to walk together','Happy anniversary, bless more people','Thank you to every companion'],
  custom:['A day worth remembering','Thank you for being here','Keep this moment']},
 occYears:y=>`${y} years`,occYearNo:y=>`Year ${y}`,occTogether:d=>`${d} days together`,
 occDays:d=>`Day ${d}`,occCountdown:d=>`${d} days to go`,occAge:y=>`Happy ${y}th birthday`,
 occFullMonth:'Happy one month',occHundred:'Happy 100 days',occGradYear:y=>`Class of ${y}`,
 occSince:d=>`Since ${d}`,occHintNone:'Add the anniversary date to count years and days automatically.',
 posterAutoDone:'Poster ready: layout and title filled in',
 posterPngDone:(s,d)=>`Poster PNG downloaded (${d}, ${s})`,posterPdfDone:s=>`Poster PDF downloaded (${s})`,
 posterFail:'Poster failed. Try a smaller size or fewer photos.',
 posterPreviewLabel:'Recap poster preview',posterSizeInfo:(n,d)=>`${n} · exports at ${d}`,
 bothDone:'Poster downloaded, exporting video…',
 storyTitle:'Video storybook (with voice)',
 storyLead:'Cover → page turns → end page. Each page pairs a photo with story text; record your own voice per page and export with subtitles.',
 storyTtsNote:'Voice note: per-page recordings go into the exported video. Text-to-speech is preview only (browsers cannot record it into exports); use recordings for sound in exports. Cantonese voice quality needs a human ear check; do not trust the language label.',
 storySourceLabel:'Story source',storySources:{photos:'Photo storybook',script:'Script / novel storybook'},
 storyTemplateLabel:'Template',
 storyTemplates:{anniversary:'Anniversary',birthday:'Birthday',child:'Child growing up',travel:'Family trip',church:'Church activity',school:'School year'},
 scriptLabel:'Script / novel / story text (paste)',scriptPh:'Paste your script, novel or story outline…',
 scriptUpload:'Upload .txt file',scriptSample:'Try an original short story',
 scriptFileNote:'Word / PDF cannot be parsed yet; copy and paste the text instead. Text stays on your device.',
 episodeLabel:'Episode length (long stories split)',audienceLabel:'Audience age',
 audiences:{child:'Children (big text, short lines)',family:'Family',teen:'Teens',adult:'Adults'},
 artStyleLabel:'Art style (on-device template art)',
 artStyles:{picture:'Picture book',watercolor:'Watercolour',anime:'Anime',film:'Cinematic',chibi:'Chibi',photo:'Photos first'},
 artStyleNote:'Art styles draw original template art; choose “Photos first” to use your photos, or swap per page. Template art is not AI-generated and is limited, honestly labelled.',
 charactersLabel:'Character sheet (names / appearance, consistency notes)',
 byokTitle:'AI illustrations (advanced, interface reserved)',
 byokNote:'No AI provider is connected yet; nothing is sent anywhere. When connected: keys stay on-device, every send needs confirmation, and template art works without a key.',
 byokKeyLabel:'API key (this device only, never exported)',byokConfirm:'Ask me before sending text to AI',
 copyrightNote:'Copyright: use only original, licensed or public-domain works; check rights before publishing.',
 storyDraft:'✨ Make storybook draft',
 storyDraftHint:'Photo mode writes only from your dates and captions, inventing no facts. Script mode splits by paragraph / dialogue / length on-device, without pretending AI understanding. Edit every page after.',
 ttsLangLabel:'Read-aloud preview language',storyEpisodeLabel:'Episode to export',flipSound:'Page-turn sound (original synth)',
 storyMusicNote:'Background music: add your own music on the Export tab; it ducks automatically under narration.',
 wholeAudio:'Upload full narration (auto-split)',storyPagesTitle:'Edit pages (text / voice)',
 exportStoryVideo:'Export storybook video',exportStoryPdf:'Export printable storybook PDF',
 exportSrt:'Export subtitles .srt',exportScript:'Download narration script',exportStoryCover:'Export cover / thumbnail',
 storyPage:(i,n)=>`Page ${i} of ${n}`,storyCover:'Cover',storyEnd:'End page',
 pageTextPh:'Story text for this page (1–3 sentences)',pageTitlePh:'Page title (optional)',
 recStart:'🎙 Record',recStop:'⏹ Stop',recPlay:'▶ Play recording',recDelete:'Delete recording',recNone:'No recording',
 ttsPreview:'🔊 Read aloud',pageDur:'Seconds on page (0 = auto)',pagePhoto:'Photo for this page',styleGraphic:'Template art',
 storyDraftDone:n=>`Storybook draft ready: ${n} pages. Edit text and record voice per page.`,
 storyNeedPages:'Make a draft first, or add photos / paste story text',
 scriptNeedText:'Paste story text first, or try the original short story',
 recFail:'Recording failed. Check microphone permission, or upload an audio file.',
 recDone:d=>`Recorded (${d}s)`,wholeAudioDone:n=>`Narration split across ${n} pages`,
 storyPdfDone:s=>`Storybook PDF downloaded (${s})`,srtDone:'Subtitles .srt downloaded',
 scriptDone:'Narration script downloaded',storyCoverDone:'Cover / thumbnail PNG downloaded',
 episodeAll:'Whole book',episodeNo:n=>`Episode ${n}`,
 templateOpen:{anniversary:'A day worth savouring slowly.',birthday:'Happy birthday; a year of smiles lives here.',
  child:'Growing-up days, kept page by page.',travel:'Our family journey starts here.',
  church:'Grateful to walk together; remembering these days.',school:'A school year of learning.'},
 templatePage:(date,cap)=>cap?cap:(date?`${date}, a page worth remembering.`:'A page worth remembering.'),
 sampleStoryTitle:'Little Lamp and the Letter by the Sea',
 sampleStory:'Chapter 1 The Lighthouse\nLittle Lamp lived in a small house by the sea and watched the distant lighthouse every night. “Grandpa Lighthouse, will you blink tonight?” she whispered.\n\nOne quiet night the light flashed gently, as if saying, “I am here.” Little Lamp fell asleep smiling.\n\nChapter 2 A Letter\nNext morning a letter waited at the door, from Grandma far away. She wrote: “Next week I will come back and watch the sea with you.”\n\nLittle Lamp jumped with joy and drew a picture for Grandma: a lighthouse, the sea, and two people holding hands.\n\nA week later Grandma really came. They sat by the sea as the light swept softly over the water. “Grandma, the lighthouse is blinking tonight.” Grandma smiled. “Because it is happy too.”',
 months:['January','February','March','April','May','June','July','August','September','October','November','December'],
 weekdays:['S','M','T','W','T','F','S'],
 layoutNames:{calendar:'Calendar',mosaic:'Photo Mosaic Text',diary:'Grid Diary',floating:'Floating Photos',flip:'Page Flip'},
 layoutHints:{calendar:'Month title + dated photo cells, best with 7–31 photos',mosaic:'Big text filled with photos, best with 9–30 photos',diary:'Date cells + one-line captions, best with 4–12 photos',floating:'Photos float in over a big year, best with 5–12 photos',flip:'Album page turns + year transition, best with 4–20 photos'},
 defaultTitle:'My Recap',defaultSubtitle:'Keep the good moments',defaultEnd:'Thanks for watching · See you next year',
 demoNames:['Seaside sunset','Mountains','City night','Garden','Lakeside','Starry sky','Autumn leaves','Snowy peak'],
 demoCaptions:['A walk by the sea','A fine hiking day','City lights','Days in bloom','Picnic by the lake','Look up at the stars','Autumn colours','Snowy peak afar'],
 photoCount:n=>`${n} photo(s)`,noPhotos:'No photos yet',addedPhotos:n=>`Added ${n} photo(s)`,
 heicFail:n=>`${n} photo(s) could not be opened (possibly HEIC, unsupported by this browser). Share as “Most Compatible” (JPG) from your photo library and try again.`,
 genericFail:n=>`${n} file(s) could not be opened and were skipped.`,demoLoaded:'Demo photos loaded (original artwork, not real photos)',
 sortedDone:'Sorted by date',autoDone:'Auto recap ready: sorted, layout and cover chosen',
 autoNeedPhotos:'Add photos first, or try the demo photos',
 coverSet:'Cover photo set',deleted:'Photo deleted',cleared:'Cleared',
 moveUp:'Move up',moveDown:'Move down',del:'Delete',setCover:'Set as cover',captionPh:'One-line caption (optional)',dateLabel:'Date',
 probeFormat:f=>`Format: ${f}`,probeRes:r=>`Resolution: ${r}`,probeDur:d=>`Estimated length: about ${d}s`,
 probeSize:s=>`Estimated file size: about ${s} (actual may vary)`,probeMusicNone:'Music: none added (export works without music)',
 probeMusicOk:d=>`Music: added, ${d}s, long enough`,probeMusicShort:(d,v)=>`Music: ${d}s, shorter than the ${v}s video; it will loop`,
 probeNoRec:'This browser cannot record video. You can still export a cover PNG; try the latest Chrome / Safari.',
 exporting:p=>`Exporting… ${p}% (keep this page open)`,exportDone:(f,s)=>`Exported: ${f}, ${s}`,
 exportFail:'Export failed. Try fewer photos, fewer seconds per photo, or export a cover PNG instead.',
 exportCancelled:'Export cancelled',coverDone:'Cover PNG downloaded',shareFail:'Direct file sharing is not supported here; downloaded instead.',
 musicLoaded:(n,d)=>`Music added: ${n} (${d}s)`,musicFail:'Could not read that music file. Try MP3 / M4A / WAV.',
 dataCleared:'Local settings, draft and photos cleared',draftSaved:'Draft saved on this device',draftLoaded:n=>`Draft restored (${n} photos)`,
 updateReady:'A new version is ready. Refresh to update.',play:'Play',pause:'Pause',
 estMB:mb=>`${mb} MB`,recapWord:'Recap',
}};
const LAYOUTS=['calendar','mosaic','diary','floating','flip'];
const THEMES=[
 {id:'teal',bg1:'#0e3a45',bg2:'#17708a',accent:'#ffb454',ink:'#ffffff',paper:'#f7f3ea'},
 {id:'plum',bg1:'#3a1c4d',bg2:'#7a3b69',accent:'#ffd166',ink:'#ffffff',paper:'#faf3f0'},
 {id:'forest',bg1:'#14342b',bg2:'#2e6b4f',accent:'#f4d35e',ink:'#ffffff',paper:'#f4f6ec'},
 {id:'ink',bg1:'#14181f',bg2:'#2c3644',accent:'#ff6b4a',ink:'#ffffff',paper:'#f2f2f2'},
];
const RATIOS={'9:16':[720,1280],'1:1':[960,960],'16:9':[1280,720]};
const POSTER_LAYOUTS=['year12','collage','mosaic','diary'];
const OCCASIONS=['recap','wedding','dating','birthday','baby','graduation','retirement','work','church','custom'];
const POSTER_SIZES={ // export pixels; A4 = 300dpi
 a4p:[2480,3508],a4l:[3508,2480],ig45:[2160,2700],story:[2160,3840],square:[2160,2160]};

/* ================= state ================= */
const now=new Date();
const S={
 lang:'zh-Hant',mode:'general',layout:'calendar',ratio:'9:16',theme:'teal',fit:'cover',
 title:'',subtitle:'',endText:'',bigText:'',year:now.getFullYear(),month:now.getMonth(),
 perSec:1.2,trans:1,titleCard:true,endCard:true,safeZone:false,
 largeText:false,contrast:false,reduceMotion:false,draft:false,
 posterLayout:'year12',posterSize:'a4p',posterMargin:50,posterBorder:true,posterDates:true,
 occasion:'recap',occNames:'',occDate:'',blessing:'',
 story:{source:'photos',template:'anniversary',style:'picture',audience:'family',
  episodeMins:3,episode:0,flipSound:true,ttsLang:'yue',script:'',characters:'',
  byokKey:'',byokConfirm:true,pages:[],pageIdx:0,playing:false},
 photos:[],coverId:null,music:null, // music:{name,buffer,duration}
 playing:true,playT:0,exporting:false,
};
let uid=1;
const t=()=>I18N[S.lang];
const theme=()=>THEMES.find(x=>x.id===S.theme)||THEMES[0];
function saveSettings(){
 try{localStorage.setItem('recapfilm-settings',JSON.stringify({
  lang:S.lang,mode:S.mode,layout:S.layout,ratio:S.ratio,theme:S.theme,fit:S.fit,
  title:S.title,subtitle:S.subtitle,endText:S.endText,bigText:S.bigText,year:S.year,month:S.month,
  perSec:S.perSec,trans:S.trans,titleCard:S.titleCard,endCard:S.endCard,
  posterLayout:S.posterLayout,posterSize:S.posterSize,posterMargin:S.posterMargin,
  posterBorder:S.posterBorder,posterDates:S.posterDates,
  occasion:S.occasion,occNames:S.occNames,occDate:S.occDate,blessing:S.blessing,
  largeText:S.largeText,contrast:S.contrast,reduceMotion:S.reduceMotion,draft:S.draft}));}catch(e){}
}
function saveStory(){
 try{const st=S.story;
  localStorage.setItem('recapfilm-story',JSON.stringify({
   source:st.source,template:st.template,style:st.style,audience:st.audience,
   episodeMins:st.episodeMins,flipSound:st.flipSound,ttsLang:st.ttsLang,
   script:st.script.slice(0,200000),characters:st.characters,byokConfirm:st.byokConfirm,
   pages:st.pages.map(p=>({photoIndex:p.photoIndex,title:p.title,date:p.date,
    text:p.text,dur:p.dur,seed:p.seed,chapter:p.chapter||''}))}));
 }catch(e){}
}
function loadStory(){
 try{const d=JSON.parse(localStorage.getItem('recapfilm-story')||'null');
  if(d){const keep=S.story;Object.assign(S.story,d);
   S.story.pages=(d.pages||[]).map(p=>({...p,id:uid++,audio:null}));
   S.story.byokKey=keep.byokKey;}
 }catch(e){}
 try{S.story.byokKey=localStorage.getItem('recapfilm-byok')||'';}catch(e){}
}
function loadSettings(){
 try{const d=JSON.parse(localStorage.getItem('recapfilm-settings')||'null');if(d)Object.assign(S,d);}catch(e){}
 loadStory();
 if(!S.title)S.title=t().defaultTitle;
 if(!S.subtitle)S.subtitle=t().defaultSubtitle;
 if(!S.endText)S.endText=t().defaultEnd;
}
function toast(msg){const el=$('#toast');el.textContent=msg;el.hidden=false;clearTimeout(toast._h);toast._h=setTimeout(()=>el.hidden=true,3400);}

/* ================= demo photos (original generated artwork) ================= */
function demoPhoto(i){
 const c=document.createElement('canvas');c.width=900;c.height=900;const x=c.getContext('2d');
 const skies=[['#f7b267','#f4845f','#7a4a6b'],['#a8d8ea','#5e9bb8','#2c5f7c'],['#1b2a4a','#31456e','#0e1626'],
  ['#cdeac0','#8fce7e','#4a7c59'],['#fde8c8','#f2b880','#8a6ba8'],['#0b1026','#1d2a52','#3a4a7a'],
  ['#f6d8a8','#e08e45','#9c4a2f'],['#dfeef7','#a8c8e0','#5a7a9c']][i%8];
 const g=x.createLinearGradient(0,0,0,900);g.addColorStop(0,skies[0]);g.addColorStop(.6,skies[1]);g.addColorStop(1,skies[2]);
 x.fillStyle=g;x.fillRect(0,0,900,900);
 const rnd=(seed=>()=>{seed=(seed*9301+49297)%233280;return seed/233280;})(1234+i*777);
 if(i===5){x.fillStyle='#fff';for(let k=0;k<160;k++){x.globalAlpha=.4+rnd()*.6;x.beginPath();x.arc(rnd()*900,rnd()*620,1+rnd()*2.4,0,7);x.fill();}x.globalAlpha=1;}
 // sun / moon
 x.fillStyle=i===5?'#f4f1de':'#fff3d6';x.beginPath();x.arc(180+rnd()*520,150+rnd()*200,i===5?46:70,0,7);x.fill();
 // mountains
 for(let layer=0;layer<3;layer++){
  x.fillStyle=['rgba(30,50,70,.35)','rgba(24,44,60,.55)','rgba(16,34,48,.8)'][layer];
  x.beginPath();x.moveTo(0,900);
  let y=520+layer*110;
  for(let px=0;px<=900;px+=90){x.lineTo(px,y-rnd()*190-layer*10);}
  x.lineTo(900,900);x.closePath();x.fill();
  if(i===7&&layer===0){x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.moveTo(330,470);x.lineTo(450,330);x.lineTo(570,470);x.lineTo(500,430);x.lineTo(450,470);x.lineTo(400,430);x.closePath();x.fill();}
 }
 // foreground accents per scene
 if(i===0||i===4){x.fillStyle='rgba(255,255,255,.35)';for(let k=0;k<26;k++){x.fillRect(rnd()*860,700+rnd()*170,26+rnd()*60,4);}}
 if(i===2){x.fillStyle='rgba(10,16,30,.9)';for(let bx=0;bx<900;bx+=64){const h=200+rnd()*330;x.fillRect(bx,900-h,52,h);
   x.fillStyle='#ffd98a';for(let wy=900-h+16;wy<880;wy+=30)for(let wx=bx+8;wx<bx+44;wx+=16)if(rnd()>.45)x.fillRect(wx,wy,8,11);
   x.fillStyle='rgba(10,16,30,.9)';}}
 if(i===3||i===6){for(let k=0;k<70;k++){x.fillStyle=['#e4572e','#f2b880','#ffffff','#c94f7c','#f4d35e'][k%5];
   x.beginPath();x.arc(rnd()*900,640+rnd()*240,7+rnd()*13,0,7);x.fill();}}
 return c;
}
async function loadDemo(){
 pushHistory();
 S.photos=[];
 for(let i=0;i<8;i++){
  const c=demoPhoto(i);
  const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));
  const img=await createImageBitmap(blob);
  const d=new Date(S.year,S.month,3+i*3);
  S.photos.push({id:uid++,img,blob,url:URL.createObjectURL(blob),name:t().demoNames[i],
   date:d.toISOString().slice(0,10),caption:t().demoCaptions[i],demo:true});
 }
 S.coverId=S.photos[0].id;
 afterPhotosChange(t().demoLoaded);
}

/* ================= EXIF date (local parse, no GPS read) ================= */
async function exifDate(file){
 try{
  if(!/jpe?g/i.test(file.type)&&!/\.jpe?g$/i.test(file.name))return null;
  const buf=await file.slice(0,262144).arrayBuffer();const v=new DataView(buf);
  if(v.getUint16(0)!==0xFFD8)return null;
  let off=2;
  while(off+4<v.byteLength){
   const marker=v.getUint16(off);if((marker&0xFF00)!==0xFF00)break;
   const len=v.getUint16(off+2);
   if(marker===0xFFE1&&v.getUint32(off+4)===0x45786966){ // Exif
    const tiff=off+10;const le=v.getUint16(tiff)===0x4949;
    const u16=o=>v.getUint16(o,le),u32=o=>v.getUint32(o,le);
    const readIFD=(ifdOff,want)=>{
     const n=u16(ifdOff);let exifPtr=null;
     for(let i=0;i<n;i++){const e=ifdOff+2+i*12;const tag=u16(e);
      if(tag===0x8769)exifPtr=u32(e+8);
      if(want.includes(tag)){const cnt=u32(e+4);const vo=cnt<=4?e+8:tiff+u32(e+8);
       let s='';for(let k=0;k<Math.min(cnt,20);k++)s+=String.fromCharCode(v.getUint8(vo+k));
       const m=s.match(/(\d{4}):(\d{2}):(\d{2})/);if(m)return `${m[1]}-${m[2]}-${m[3]}`;}}
     return exifPtr?tiff+exifPtr:null;};
    const ifd0=tiff+u32(tiff+4);
    let r=readIFD(ifd0,[0x0132]);
    if(typeof r==='string')return r;
    if(typeof r==='number'){const r2=readIFD(r,[0x9003,0x9004]);if(typeof r2==='string')return r2;}
    return null;
   }
   off+=2+len;
  }
 }catch(e){}
 return null;
}

/* ================= photo import ================= */
async function fileToPhoto(file){
 const isHeic=/heic|heif/i.test(file.type)||/\.hei[cf]$/i.test(file.name);
 let bmp;
 try{bmp=await createImageBitmap(file);}
 catch(e){
  // fallback via <img>
  try{
   const url=URL.createObjectURL(file);
   bmp=await new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=url;});
  }catch(e2){const err=new Error('decode');err.heic=isHeic;throw err;}
 }
 // downscale to max 1600 for memory
 const max=1600,scale=Math.min(1,max/Math.max(bmp.width,bmp.height));
 let blob=file,img=bmp;
 if(scale<1||isHeic){
  const c=document.createElement('canvas');c.width=Math.round(bmp.width*scale);c.height=Math.round(bmp.height*scale);
  c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
  blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.92));
  img=await createImageBitmap(blob);
 }
 const exif=await exifDate(file);
 const date=exif||new Date(file.lastModified||Date.now()).toISOString().slice(0,10);
 return {id:uid++,img,blob,url:URL.createObjectURL(blob),name:file.name.replace(/\.[^.]+$/,''),date,caption:'',demo:false};
}
async function addFiles(files){
 const imgs=[...files].filter(f=>f.type.startsWith('image/')||/\.hei[cf]$/i.test(f.name));
 if(!imgs.length)return;
 pushHistory();
 let ok=0,heicFail=0,otherFail=0;
 for(const f of imgs){
  try{S.photos.push(await fileToPhoto(f));ok++;}
  catch(e){if(e.heic)heicFail++;else otherFail++;}
 }
 if(!S.coverId&&S.photos.length)S.coverId=S.photos[0].id;
 let msg=ok?t().addedPhotos(ok):'';
 if(heicFail)msg+=(msg?' ':'')+t().heicFail(heicFail);
 if(otherFail)msg+=(msg?' ':'')+t().genericFail(otherFail);
 afterPhotosChange(msg,heicFail||otherFail?true:false);
}

/* ================= undo / redo ================= */
let histStack=[],redoStack=[];
function snapshot(){return {photos:[...S.photos],coverId:S.coverId};}
function pushHistory(){histStack.push(snapshot());if(histStack.length>40)histStack.shift();redoStack=[];updateUndoBtns();}
function applySnap(s){S.photos=[...s.photos];S.coverId=s.coverId;renderPhotoList();updateCounts();updateProbe();saveDraftSoon();}
function updateUndoBtns(){$('#undoBtn').disabled=!histStack.length;$('#redoBtn').disabled=!redoStack.length;}

/* ================= timeline ================= */
const CARD_SEC=1.4;
function mainDuration(){return Math.max(2,S.photos.length*S.perSec);}
function totalDuration(){return (S.titleCard?CARD_SEC:0)+mainDuration()+(S.endCard?CARD_SEC:0);}
function coverPhoto(){return S.photos.find(p=>p.id===S.coverId)||S.photos[0]||null;}

/* ================= canvas drawing helpers ================= */
function rr(x,px,py,w,h,r){r=Math.min(r,w/2,h/2);x.beginPath();x.moveTo(px+r,py);x.arcTo(px+w,py,px+w,py+h,r);x.arcTo(px+w,py+h,px,py+h,r);x.arcTo(px,py+h,px,py,r);x.arcTo(px,py,px+w,py,r);x.closePath();}
function drawPhoto(x,img,px,py,w,h,fit){
 fit=fit||S.fit;
 if(fit==='cover'){
  const s=Math.max(w/img.width,h/img.height),dw=img.width*s,dh=img.height*s;
  x.save();x.beginPath();x.rect(px,py,w,h);x.clip();
  x.drawImage(img,px+(w-dw)/2,py+(h-dh)/2,dw,dh);x.restore();
 }else{
  if(fit==='blur'){
   const s=Math.max(w/img.width,h/img.height),dw=img.width*s,dh=img.height*s;
   x.save();x.beginPath();x.rect(px,py,w,h);x.clip();
   try{x.filter='blur(28px) brightness(.75)';}catch(e){}
   x.drawImage(img,px+(w-dw)/2-30,py+(h-dh)/2-30,dw+60,dh+60);
   try{x.filter='none';}catch(e){}
   x.restore();
  }else{x.fillStyle=theme().bg1;x.fillRect(px,py,w,h);}
  const s=Math.min(w/img.width,h/img.height),dw=img.width*s,dh=img.height*s;
  x.drawImage(img,px+(w-dw)/2,py+(h-dh)/2,dw,dh);
 }
}
function bgGrad(x,W,H){
 const th=theme(),g=x.createLinearGradient(0,0,W*.3,H);
 g.addColorStop(0,th.bg2);g.addColorStop(1,th.bg1);
 x.fillStyle=g;x.fillRect(0,0,W,H);
}
function font(x,size,weight){x.font=`${weight||700} ${size}px -apple-system,"PingFang HK","PingFang TC","Microsoft JhengHei","Noto Sans TC",sans-serif`;}
function fitText(x,text,maxW,size,weight){
 let s=size;font(x,s,weight);
 while(x.measureText(text).width>maxW&&s>14){s-=2;font(x,s,weight);}
 return s;
}
function wrapText(x,text,cx,y,maxW,size,weight,lh){
 font(x,size,weight);x.textAlign='center';
 const chars=[...text];let line='',yy=y;
 for(const ch of chars){
  if(x.measureText(line+ch).width>maxW&&line){x.fillText(line,cx,yy);line=ch;yy+=lh;}
  else line+=ch;
 }
 if(line)x.fillText(line,cx,yy);
 return yy;
}
function shadowText(x,text,cx,y){
 x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=18;x.shadowOffsetY=3;
 x.fillText(text,cx,y);x.restore();
}

/* ---- layout: calendar ---- */
function drawCalendar(x,W,H,p){ // p 0..1 progress of main section
 const th=theme();bgGrad(x,W,H);
 const n=S.photos.length;
 const pad=W*.07;
 x.fillStyle=th.ink;x.textAlign='left';
 const monthName=t().months[S.month];
 fitText(x,monthName,W*.7,W*.115,800);
 x.fillText(monthName,pad,H*.115);
 font(x,W*.042,600);x.globalAlpha=.85;
 x.fillText(`${S.year} · ${t().recapWord}`,pad,H*.115+W*.062);
 x.globalAlpha=1;
 // calendar grid
 const firstDay=new Date(S.year,S.month,1).getDay();
 const daysInMonth=new Date(S.year,S.month+1,0).getDate();
 const cols=7,rows=Math.ceil((firstDay+daysInMonth)/7);
 const gridW=W-pad*2,cell=gridW/cols,gx=pad,gy=H*.20;
 // weekday header
 font(x,W*.032,700);x.textAlign='center';x.globalAlpha=.8;
 t().weekdays.forEach((d,i)=>x.fillText(d,gx+cell*(i+.5),gy-8));
 x.globalAlpha=1;
 const shown=Math.floor(p*(n+2));
 const byDay={};let seq=0;
 S.photos.forEach(ph=>{const m=(ph.date||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if(m&&+m[1]===S.year&&+m[2]===S.month+1)byDay[+m[3]]=ph;});
 const useByDay=Object.keys(byDay).length>0;
 const orderOf={};S.photos.forEach((ph,i)=>orderOf[ph.id]=i);
 for(let d=1;d<=daysInMonth;d++){
  const idx=firstDay+d-1,col=idx%cols,row=Math.floor(idx/cols);
  const cx=gx+col*cell,cy=gy+row*cell;
  const photo=useByDay?byDay[d]:(d<=n?S.photos[d-1]:null);
  const hasPhoto=!!photo;
  const ord=hasPhoto?orderOf[photo.id]:99;
  x.save();rr(x,cx+2,cy+2,cell-4,cell-4,8);x.clip();
  if(hasPhoto&&ord<shown){
   const appear=clamp((p*(n+2)-ord),0,1);
   x.globalAlpha=easeOut(appear);
   drawPhoto(x,photo.img,cx+2,cy+2,cell-4,cell-4,'cover');
   x.globalAlpha=1;
  }else{
   x.fillStyle='rgba(255,255,255,.13)';x.fillRect(cx+2,cy+2,cell-4,cell-4);
  }
  x.restore();
  x.fillStyle=hasPhoto&&ord<shown?'#fff':'rgba(255,255,255,.75)';
  font(x,W*.03,700);x.textAlign='left';
  x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=4;
  x.fillText(String(d),cx+8,cy+W*.042);x.restore();
 }
 // completion stamp (original design)
 if(p>.82){
  const sp=easeOut(clamp((p-.82)/.14,0,1));
  x.save();x.translate(W*.76,gy+rows*cell+W*.085);x.rotate(-.16);x.scale(1.6-.6*sp,1.6-.6*sp);
  x.globalAlpha=sp;x.strokeStyle=th.accent;x.lineWidth=5;
  x.beginPath();x.arc(0,0,W*.085,0,7);x.stroke();
  x.fillStyle=th.accent;x.textAlign='center';font(x,W*.052,900);
  x.fillText('✓',0,W*.018);font(x,W*.03,800);x.fillText(S.lang==='en'?'DONE':'完成',0,W*.058);
  x.restore();
 }
 // bottom wide photo + title
 const by=gy+rows*cell+W*.045,bh=Math.max(60,H-by-H*.085);
 if(n>0){x.save();rr(x,pad,by,gridW,bh,18);x.clip();
  const cur=S.photos[Math.min(n-1,Math.floor(p*n))];
  drawPhoto(x,cur.img,pad,by,gridW,bh);x.restore();}
 x.fillStyle=th.ink;x.textAlign='center';
 fitText(x,S.title,W*.86,W*.052,800);
 shadowText(x,S.title,W/2,H-H*.032);
}

/* ---- layout: mosaic text ---- */
let mosaicTmp=null,mosaicCollage=null,mosaicKey='';
function buildCollage(W,H){
 const key=[S.photos.map(p=>p.id).join(','),W,H].join('|');
 if(key===mosaicKey&&mosaicCollage)return mosaicCollage;
 mosaicKey=key;
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const n=Math.max(1,S.photos.length);
 const cols=Math.ceil(Math.sqrt(n*(W/H)))+2,rows=Math.ceil(n/cols)+1;
 const cw=W/cols,ch=H/rows;
 for(let i=0;i<cols*rows;i++){
  const ph=S.photos[i%n];if(!ph)break;
  drawPhoto(x,ph.img,(i%cols)*cw,Math.floor(i/cols)*ch,cw+1,ch+1,'cover');
 }
 mosaicCollage=c;return c;
}
function drawMosaic(x,W,H,p){
 const th=theme();bgGrad(x,W,H);
 const text=(S.bigText||String(S.year)).slice(0,8);
 if(!mosaicTmp)mosaicTmp=document.createElement('canvas');
 mosaicTmp.width=W;mosaicTmp.height=H;
 const tx=mosaicTmp.getContext('2d');
 tx.clearRect(0,0,W,H);
 const collage=buildCollage(W,H);
 const pan=Math.sin(p*Math.PI*2)*W*.015;
 tx.drawImage(collage,pan,0);tx.fillStyle='rgba(255,255,255,.14)';tx.fillRect(0,0,W,H);
 tx.globalCompositeOperation='destination-in';
 tx.textAlign='center';tx.textBaseline='middle';
 let size=W*.34;if(text.length>4)size=W*1.55/text.length;
 font(tx,size,900);
 while(tx.measureText(text).width>W*.94&&size>30){size-=6;font(tx,size,900);}
 const reveal=easeOut(clamp(p*1.6,0,1));
 tx.save();tx.translate(W/2,H*.46);tx.scale(.86+.14*reveal,.86+.14*reveal);
 tx.fillStyle='#fff';tx.fillText(text,0,0);tx.restore();
 tx.globalCompositeOperation='source-over';
 x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=26;x.shadowOffsetY=8;
 x.drawImage(mosaicTmp,0,0);x.restore();
 x.textBaseline='alphabetic';
 x.fillStyle=th.ink;x.textAlign='center';
 fitText(x,S.title,W*.86,W*.06,800);shadowText(x,S.title,W/2,H*.46+size*.62);
 font(x,W*.04,600);x.globalAlpha=.9;
 wrapText(x,S.subtitle,W/2,H*.46+size*.62+W*.07,W*.84,W*.04,600,W*.055);
 x.globalAlpha=1;
 // bottom filmstrip
 const n=S.photos.length,stripH=H*.085,sy=H-stripH-H*.03;
 if(n>0){const sw=stripH*1.25,gap=8,total=n*sw+(n-1)*gap;
  let sx=(W-total)/2+ (p*(total-W)*-.0);
  const offset=total>W? -p*(total-W+W*.1):0;
  S.photos.forEach((ph,i)=>{x.save();rr(x,sx+offset+i*(sw+gap),sy,sw,stripH,10);x.clip();
   drawPhoto(x,ph.img,sx+offset+i*(sw+gap),sy,sw,stripH,'cover');x.restore();});}
}

/* ---- layout: grid diary ---- */
function drawDiary(x,W,H,p){
 const th=theme();
 x.fillStyle=th.paper;x.fillRect(0,0,W,H);
 const pad=W*.07,n=S.photos.length;
 x.fillStyle='#2b2b2b';x.textAlign='left';
 font(x,W*.034,700);x.globalAlpha=.65;
 x.fillText(`${t().months[S.month]} ${S.year}`.toUpperCase(),pad,H*.062);x.globalAlpha=1;
 fitText(x,S.title,W*.86,W*.068,800);x.fillText(S.title,pad,H*.062+W*.078);
 const cols=W>H?3:2;
 const perPage=cols*(W>H?2:3);
 const pages=Math.max(1,Math.ceil(n/perPage));
 const pageFloat=p*pages,page=Math.min(pages-1,Math.floor(pageFloat));
 const pageP=clamp(pageFloat-page,0,1);
 const gridY=H*.062+W*.115,gridH=H-gridY-H*.045;
 const rows=Math.max(1,Math.ceil(Math.min(perPage,n-page*perPage)/cols));
 const cw=(W-pad*2-(cols-1)*W*.03)/cols,ch=Math.min(gridH/rows,cw*1.55);
 for(let i=0;i<perPage;i++){
  const idx=page*perPage+i;if(idx>=n)break;
  const ph=S.photos[idx],col=i%cols,row=Math.floor(i/cols);
  const cx=pad+col*(cw+W*.03),cy=gridY+row*ch;
  const appear=easeOut(clamp(pageP*perPage*1.4-i,0,1));
  x.save();x.globalAlpha=appear;x.translate(0,(1-appear)*26);
  const imgH=ch*.72;
  x.save();rr(x,cx,cy,cw,imgH,12);x.clip();drawPhoto(x,ph.img,cx,cy,cw,imgH);x.restore();
  x.fillStyle='#2b2b2b';x.textAlign='left';
  font(x,W*.03,700);x.globalAlpha=appear*.6;
  x.fillText(ph.date||'',cx+2,cy+imgH+W*.04);x.globalAlpha=appear;
  if(ph.caption){fitText(x,ph.caption,cw,W*.036,600);x.fillText(ph.caption,cx+2,cy+imgH+W*.082);}
  x.restore();
 }
 // page dots
 if(pages>1){for(let i=0;i<pages;i++){x.fillStyle=i===page?'#2b2b2b':'rgba(0,0,0,.25)';
  x.beginPath();x.arc(W/2+(i-(pages-1)/2)*22,H-H*.022,5,0,7);x.fill();}}
}

/* ---- layout: floating ---- */
function drawFloating(x,W,H,p,time){
 const th=theme(),n=S.photos.length;
 if(n>0){drawPhoto(x,S.photos[0].img,0,0,W,H,'cover');
  x.fillStyle='rgba(8,24,32,.55)';x.fillRect(0,0,W,H);}
 else bgGrad(x,W,H);
 x.fillStyle='#fff';x.textAlign='center';
 const yearScale=.9+.1*easeOut(clamp(p*2,0,1));
 x.save();x.translate(W/2,H*.44);x.scale(yearScale,yearScale);
 font(x,W*.21,900);shadowText(x,String(S.year),0,0);x.restore();
 fitText(x,S.title,W*.86,W*.058,800);shadowText(x,S.title,W/2,H*.44+W*.1);
 // floating polaroids
 const spots=[[.17,.15,-.09],[.83,.13,.08],[.15,.76,.07],[.85,.78,-.07],[.5,.11,.03],[.5,.86,-.04],[.13,.46,.1],[.87,.46,-.1]];
 const show=Math.min(n,8);
 const pw=W*.27,ph2=pw*1.18;
 for(let i=0;i<show;i++){
  const appear=easeOut(clamp(p*show*1.5-i,0,1));
  if(appear<=0)continue;
  const [fx,fy,rot]=spots[i%spots.length];
  const bob=S.reduceMotion?0:Math.sin(time*1.4+i*1.7)*H*.008;
  x.save();x.globalAlpha=appear;
  x.translate(fx*W,fy*H+bob+(1-appear)*60);x.rotate(rot*(1.6-.6*appear));
  x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=22;x.shadowOffsetY=10;
  x.fillStyle='#fff';rr(x,-pw/2,-ph2/2,pw,ph2,10);x.fill();
  x.shadowColor='transparent';
  x.save();rr(x,-pw/2+8,-ph2/2+8,pw-16,ph2-44,6);x.clip();
  drawPhoto(x,S.photos[i].img,-pw/2+8,-ph2/2+8,pw-16,ph2-44,'cover');x.restore();
  x.restore();
 }
}

/* ---- layout: flip ---- */
function drawFlip(x,W,H,p){
 const th=theme(),n=Math.max(1,S.photos.length);
 x.fillStyle='#10151c';x.fillRect(0,0,W,H);
 const idxF=p*n,idx=Math.min(n-1,Math.floor(idxF)),local=idxF-idx;
 const transDur=clamp(.32/S.trans,0.12,.6);
 const pad=Math.min(W,H)*.055;
 const bx=pad,by=H*.09,bw=W-pad*2,bh=H*.74;
 const drawPage=(ph,flipT,alpha)=>{
  x.save();x.globalAlpha=alpha;
  x.translate(bx+bw/2,by+bh/2);
  const sx=Math.cos(flipT*Math.PI/2);
  x.transform(Math.max(.02,sx),0,-flipT*.12,1,0,0);
  x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=30;x.shadowOffsetY=12;
  x.fillStyle='#fff';rr(x,-bw/2,-bh/2,bw,bh,14);x.fill();
  x.shadowColor='transparent';
  x.save();rr(x,-bw/2+12,-bh/2+12,bw-24,bh-96,10);x.clip();
  drawPhoto(x,ph.img,-bw/2+12,-bh/2+12,bw-24,bh-96);x.restore();
  x.fillStyle='#333';x.textAlign='center';
  if(ph.caption){fitText(x,ph.caption,bw*.85,W*.04,600);x.fillText(ph.caption,0,bh/2-34);}
  font(x,W*.03,600);x.globalAlpha=alpha*.55;x.fillText(ph.date||'',0,bh/2-8);
  // page shading
  const g=x.createLinearGradient(-bw/2,0,bw/2,0);
  g.addColorStop(0,`rgba(0,0,0,${.28*flipT})`);g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${.18*flipT})`);
  x.globalAlpha=alpha;x.fillStyle=g;rr(x,-bw/2,-bh/2,bw,bh,14);x.fill();
  x.restore();
 };
 const cur=S.photos[idx],next=S.photos[Math.min(n-1,idx+1)];
 if(local>1-transDur&&idx<n-1){
  const ft=ease((local-(1-transDur))/transDur);
  drawPage(next,1-ft,1);
  drawPage(cur,ft,1);
 }else drawPage(cur,0,1);
 // year transition digits
 x.fillStyle='#fff';x.textAlign='center';
 font(x,W*.085,900);
 const yearStr=String(S.year);
 shadowText(x,yearStr,W/2,by+bh+H*.085);
 fitText(x,S.title,W*.86,W*.045,700);x.globalAlpha=.92;
 shadowText(x,S.title,W/2,by+bh+H*.085+W*.065);x.globalAlpha=1;
}

/* ---- title / end cards ---- */
function drawCard(x,W,H,kind,p){
 const th=theme(),cover=coverPhoto();
 if(cover){drawPhoto(x,cover.img,0,0,W,H,'cover');x.fillStyle='rgba(8,24,32,.5)';x.fillRect(0,0,W,H);}
 else bgGrad(x,W,H);
 const a=easeOut(clamp(p*2.2,0,1));
 x.save();x.globalAlpha=a;x.translate(0,(1-a)*30);
 x.fillStyle='#fff';x.textAlign='center';
 if(kind==='title'){
  font(x,W*.04,700);x.globalAlpha=a*.85;
  x.fillText(`${S.year} · ${t().months[S.month]}`.toUpperCase(),W/2,H*.4);x.globalAlpha=a;
  wrapText(x,S.title,W/2,H*.47,W*.86,fitText(x,S.title,W*.86,W*.095,900),900,W*.115);
  font(x,W*.042,600);x.globalAlpha=a*.92;
  wrapText(x,S.subtitle,W/2,H*.47+W*.17,W*.82,W*.042,600,W*.06);x.globalAlpha=a;
 }else{
  font(x,W*.16,900);shadowText(x,'✓',W/2,H*.44);
  wrapText(x,S.endText,W/2,H*.54,W*.86,fitText(x,S.endText,W*.86,W*.07,800),800,W*.09);
  font(x,W*.04,600);x.globalAlpha=a*.9;
  x.fillText(`${S.title} · ${S.year}`,W/2,H*.54+W*.13);x.globalAlpha=a;
 }
 x.restore();
}

/* ---- master render ---- */
function renderFrame(x,W,H,timeSec){
 x.clearRect(0,0,W,H);
 const total=totalDuration();let tt=clamp(timeSec,0,total-0.001);
 if(!S.photos.length){bgGrad(x,W,H);x.fillStyle='#fff';x.textAlign='center';
  wrapText(x,t().emptyPreview,W/2,H*.48,W*.8,W*.05,700,W*.07);return;}
 if(S.titleCard&&tt<CARD_SEC){drawCard(x,W,H,'title',tt/CARD_SEC);return;}
 tt-=(S.titleCard?CARD_SEC:0);
 const md=mainDuration();
 if(tt<md){
  const p=tt/md;
  ({calendar:drawCalendar,mosaic:drawMosaic,diary:drawDiary,floating:drawFloating,flip:drawFlip}[S.layout])(x,W,H,p,tt);
  return;
 }
 tt-=md;
 drawCard(x,W,H,'end',clamp(tt/CARD_SEC,0,1));
}
function drawSafeZone(x,W,H){
 if(S.ratio!=='9:16')return;
 x.save();x.strokeStyle='rgba(255,80,80,.95)';x.lineWidth=3;x.setLineDash([14,10]);
 x.strokeRect(W*.06,H*.13,W*.88,H*.68);
 x.setLineDash([]);x.fillStyle='rgba(255,80,80,.95)';x.textAlign='left';font(x,W*.032,800);
 x.fillText('SAFE',W*.075,H*.125);
 x.fillStyle='rgba(255,80,80,.18)';
 x.fillRect(0,0,W,H*.13);x.fillRect(0,H*.81,W,H*.19);x.fillRect(W*.86,H*.45,W*.14,H*.36);
 x.restore();
}


/* ================= poster (回顧海報 / 紀念日) ================= */
function occMilestone(){
 const L=t(),empty={line1:'',line2:'',days:null,years:0};
 if(!S.occDate)return empty;
 const m=S.occDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!m)return empty;
 const start=new Date(+m[1],+m[2]-1,+m[3]);
 const today=new Date();today.setHours(0,0,0,0);
 const days=Math.round((today-start)/86400000);
 if(days<0)return{line1:L.occCountdown(-days),line2:S.occDate,days,years:0};
 let years=today.getFullYear()-start.getFullYear();
 if(today<new Date(today.getFullYear(),start.getMonth(),start.getDate()))years--;
 years=Math.max(0,years);
 switch(S.occasion){
  case 'birthday':return{line1:years>0?L.occAge(years):L.occasions.birthday,line2:S.occDate,days,years};
  case 'baby':return{line1:days<=45?L.occFullMonth:days<=130?L.occHundred:L.occDays(days),line2:L.occTogether(days),days,years};
  case 'graduation':return{line1:L.occGradYear(start.getFullYear()),line2:S.occDate,days,years};
  case 'retirement':return{line1:L.occasions.retirement,line2:S.occDate,days,years};
  case 'wedding':case 'dating':
   return{line1:years>=1?`${L.occYears(years)} · ${L.occYearNo(years+1)}`:L.occDays(days),line2:L.occTogether(days),days,years};
  default:
   return{line1:years>=1?L.occYears(years):L.occDays(days),line2:L.occSince(S.occDate),days,years};
 }
}
function occAutoTitle(){
 if(S.occasion==='recap')return null;
 const label=t().occasions[S.occasion],base=S.occNames.trim();
 return base?`${base} · ${label}`:label;
}
function posterHeader(){
 const L=t(),ms=occMilestone(),isOcc=S.occasion!=='recap';
 return{
  kicker:isOcc?L.occasions[S.occasion]:`${S.year} · ${L.recapWord}`,
  title:(isOcc&&S.occNames.trim())?S.occNames.trim():S.title,
  line:isOcc?(ms.line1||''):S.subtitle,
  line2:isOcc?(ms.line2||''):'',
  blessing:S.blessing.trim(),
 };
}
function truncText(x,text,maxW){
 if(x.measureText(text).width<=maxW)return text;
 let s=text;
 while(s.length>1&&x.measureText(s+'…').width>maxW)s=s.slice(0,-1);
 return s+'…';
}
function posterMarginU(W,H){return Math.min(W,H)/100*(2.2+S.posterMargin/100*5.5);}
function drawPosterHead(x,W,y,m,u,ink,align,availW){
 const AW=availW||(W-m*2);
 const th=theme(),hd=posterHeader(),cx=align==='left'?m:W/2;
 x.textAlign=align==='left'?'left':'center';
 // kicker pill
 font(x,u*3.1,800);
 const kw=x.measureText(hd.kicker).width+u*5,kh=u*5.6;
 const kx=align==='left'?m:W/2-kw/2;
 x.fillStyle=th.accent;rr(x,kx,y,kw,kh,kh/2);x.fill();
 x.fillStyle=th.bg1;x.textAlign='center';
 x.fillText(hd.kicker,kx+kw/2,y+kh*.68);
 x.textAlign=align==='left'?'left':'center';
 let yy=y+kh+u*7.6;
 x.fillStyle=ink;
 fitText(x,hd.title,AW,u*7.4,900);
 x.fillText(truncText(x,hd.title,AW),cx,yy);
 if(hd.line){yy+=u*5.6;x.fillStyle=th.accent;
  fitText(x,hd.line,AW,u*4.3,800);
  x.fillText(truncText(x,hd.line,AW),cx,yy);}
 if(hd.line2){yy+=u*4.6;x.fillStyle=ink;x.globalAlpha=.75;
  font(x,u*3.4,600);x.fillText(hd.line2,cx,yy);x.globalAlpha=1;}
 return yy+u*2.4;
}
function drawPosterFoot(x,W,H,m,u,ink){
 const hd=posterHeader();
 if(!hd.blessing)return u*1.5;
 x.fillStyle=ink;x.textAlign='center';x.globalAlpha=.95;
 fitText(x,hd.blessing,W-m*2,u*4,700);
 x.fillText(truncText(x,hd.blessing,W-m*2),W/2,H-m*.72);
 x.globalAlpha=1;
 return u*7.5;
}
function posterCell(x,ph,px,py,w,h,r){
 x.save();rr(x,px,py,w,h,r);x.clip();
 if(ph)drawPhoto(x,ph.img,px,py,w,h);
 else{x.fillStyle='rgba(255,255,255,.14)';x.fillRect(px,py,w,h);}
 x.restore();
}
function cellBand(x,px,py,w,h,left,right,u){
 const g=x.createLinearGradient(0,py,0,py+h);
 g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.62)');
 x.fillStyle=g;x.fillRect(px,py,w,h);
 x.fillStyle='#fff';x.textAlign='left';font(x,u*3.6,800);
 x.fillText(left,px+u*2.2,py+h-u*2);
 if(right){x.textAlign='right';font(x,u*2.9,600);x.globalAlpha=.9;
  x.fillText(right,px+w-u*2.2,py+h-u*2);x.globalAlpha=1;}
}
function posterYear12(x,W,H){
 const th=theme(),u=Math.min(W,H)/100,m=posterMarginU(W,H);
 bgGrad(x,W,H);
 const top=drawPosterHead(x,W,m,m,u,th.ink,'center');
 const footH=posterHeader().blessing?u*8:u*2;
 const cols=W>H?4:3,rows=12/cols,gap=u*1.5;
 const gw=W-m*2,gh=H-top-m-footH;
 const cw=(gw-gap*(cols-1))/cols,ch=(gh-gap*(rows-1))/rows;
 // representative photo per month
 const byMonth={},used=new Set();
 S.photos.forEach(ph=>{const mm=(ph.date||'').match(/^(\d{4})-(\d{2})-/);
  if(mm&&+mm[1]===S.year&&!byMonth[+mm[2]-1]){byMonth[+mm[2]-1]=ph;used.add(ph.id);}});
 const pool=S.photos.filter(p=>!used.has(p.id));
 let pi=0;
 const reps=[];
 for(let mo=0;mo<12;mo++){
  if(byMonth[mo])reps.push(byMonth[mo]);
  else if(pool.length)reps.push(pool[pi++%pool.length]);
  else reps.push(S.photos[mo%Math.max(1,S.photos.length)]||null);
 }
 for(let mo=0;mo<12;mo++){
  const cx=m+(mo%cols)*(cw+gap),cy=top+Math.floor(mo/cols)*(ch+gap);
  posterCell(x,reps[mo],cx,cy,cw,ch,u*1.8);
  x.save();rr(x,cx,cy,cw,ch,u*1.8);x.clip();
  cellBand(x,cx,cy+ch-u*8,cw,u*8,t().months[mo],
   S.posterDates&&reps[mo]?.date?reps[mo].date.slice(5):'',u);
  x.restore();
 }
 if(Object.keys(byMonth).length===12){ // completion stamp, original design
  x.save();x.translate(W-m-u*7,H-m-footH-u*5);x.rotate(-.16);
  x.strokeStyle=th.accent;x.lineWidth=u*.55;
  x.beginPath();x.arc(0,0,u*6.4,0,7);x.stroke();
  x.fillStyle=th.accent;x.textAlign='center';font(x,u*4.2,900);
  x.fillText('✓',0,u*1.4);font(x,u*2.5,800);
  x.fillText(S.lang==='en'?'DONE':'完成',0,u*4.4);x.restore();
 }
 drawPosterFoot(x,W,H,m,u,th.ink);
}
function posterCollage(x,W,H){
 const th=theme(),u=Math.min(W,H)/100,m=posterMarginU(W,H),hd=posterHeader();
 bgGrad(x,W,H);
 const cover=coverPhoto();
 const others=S.photos.filter(p=>p.id!==cover?.id);
 const small=i=>others.length?others[i%others.length]:cover;
 const footH=hd.blessing?u*8:u*2;
 const overlay=(px,py,w,h)=>{
  x.save();rr(x,px,py,w,h,u*2);x.clip();
  const bh=u*15,g=x.createLinearGradient(0,py+h-bh,0,py+h);
  g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.66)');
  x.fillStyle=g;x.fillRect(px,py+h-bh,w,bh);
  x.fillStyle='#fff';x.textAlign='left';
  if(hd.blessing){fitText(x,hd.blessing,w-u*6,u*4.6,800);
   x.fillText(truncText(x,hd.blessing,w-u*6),px+u*3.4,py+h-u*3.2);}
  x.restore();
 };
 if(W>H){ // landscape: big left, header + grid right
  const bw=(W-m*2)*.56,bh=H-m*2-footH;
  posterCell(x,cover,m,m,bw,bh,u*2);overlay(m,m,bw,bh);
  const rx=m+bw+u*3,rw=W-m-rx;
  const top=drawPosterHead(x,W,m,rx,u,th.ink,'left',rw);
  const cols=2,rows=4,gap=u*1.5;
  const gw=rw,gh=H-top-m-footH;
  const cw=(gw-gap)/cols,ch=(gh-gap*(rows-1))/rows;
  for(let i=0;i<cols*rows;i++){
   const cx=rx+(i%cols)*(cw+gap),cy=top+Math.floor(i/cols)*(ch+gap);
   posterCell(x,small(i),cx,cy,cw,ch,u*1.6);
   if(S.posterDates&&small(i)?.date){x.save();rr(x,cx,cy,cw,ch,u*1.6);x.clip();
    cellBand(x,cx,cy+ch-u*6.4,cw,u*6.4,small(i).date.slice(5),'',u*.82);x.restore();}
  }
 }else{
  const top=drawPosterHead(x,W,m,m,u,th.ink,'center');
  const gw=W-m*2,availH=H-top-m-footH;
  const bh=availH*.56;
  posterCell(x,cover,m,top,gw,bh,u*2);overlay(m,top,gw,bh);
  const cols=4,rows=2,gap=u*1.5,gy=top+bh+gap;
  const cw=(gw-gap*(cols-1))/cols,ch=(availH-bh-gap*rows)/rows;
  for(let i=0;i<cols*rows;i++){
   const cx=m+(i%cols)*(cw+gap),cy=gy+Math.floor(i/cols)*(ch+gap);
   posterCell(x,small(i),cx,cy,cw,ch,u*1.6);
   if(S.posterDates&&small(i)?.date){x.save();rr(x,cx,cy,cw,ch,u*1.6);x.clip();
    cellBand(x,cx,cy+ch-u*6.4,cw,u*6.4,small(i).date.slice(5),'',u*.82);x.restore();}
  }
 }
 if(!hd.blessing)drawPosterFoot(x,W,H,m,u,th.ink);
}
function posterMosaic(x,W,H){
 const th=theme(),u=Math.min(W,H)/100,m=posterMarginU(W,H),hd=posterHeader(),ms=occMilestone();
 bgGrad(x,W,H);
 const top=drawPosterHead(x,W,m,m,u,th.ink,'center');
 const footH=hd.blessing?u*8:u*2;
 const stripH=Math.max(u*11,H*.07),stripY=H-m-footH-stripH;
 const anniv=['wedding','dating','work','church'].includes(S.occasion);
 const text=(S.bigText||(anniv&&ms.years>=1?String(ms.years):String(S.year))).slice(0,8);
 const areaY=top,areaH=stripY-u*4-areaY;
 const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;
 const tx=tmp.getContext('2d');
 const n=Math.max(1,S.photos.length);
 const cols=Math.ceil(Math.sqrt(n*(W/H)))+2,rows=Math.ceil(n/cols)+1;
 const cw=W/cols,ch=H/rows;
 for(let i=0;i<cols*rows;i++){const ph=S.photos[i%n];if(!ph)break;
  drawPhoto(tx,ph.img,(i%cols)*cw,Math.floor(i/cols)*ch,cw+1,ch+1,'cover');}
 tx.fillStyle='rgba(255,255,255,.14)';tx.fillRect(0,0,W,H);
 tx.globalCompositeOperation='destination-in';
 tx.textAlign='center';tx.textBaseline='middle';
 let size=Math.min(W*.4,areaH*.92);if(text.length>4)size=Math.min(size,W*1.55/text.length);
 font(tx,size,900);
 while(tx.measureText(text).width>W-m*2&&size>30){size-=6;font(tx,size,900);}
 tx.fillStyle='#fff';tx.fillText(text,W/2,areaY+areaH/2);
 tx.globalCompositeOperation='source-over';tx.textBaseline='alphabetic';
 x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=u*2.4;x.shadowOffsetY=u*.8;
 x.drawImage(tmp,0,0);x.restore();
 tmp.width=tmp.height=0;
 // bottom filmstrip
 const show=Math.min(S.photos.length,8),gap=u*1.4;
 const sw=(W-m*2-gap*(show-1))/show;
 for(let i=0;i<show;i++)
  posterCell(x,S.photos[i],m+i*(sw+gap),stripY,sw,stripH,u*1.4);
 drawPosterFoot(x,W,H,m,u,th.ink);
}
function posterDiary(x,W,H){
 const th=theme(),u=Math.min(W,H)/100,m=posterMarginU(W,H);
 x.fillStyle=th.paper;x.fillRect(0,0,W,H);
 const top=drawPosterHead(x,W,m,m,u,'#2b2b2b','left');
 const footH=posterHeader().blessing?u*8:u*2;
 const n=Math.min(S.photos.length,12);
 const cols=W>H?4:(n<=6?2:3),rows=Math.max(1,Math.ceil(n/cols)),gap=u*2;
 const gw=W-m*2,gh=H-top-m-footH;
 const cw=(gw-gap*(cols-1))/cols,ch=(gh-gap*(rows-1))/rows;
 const textH=Math.min(u*9.5,ch*.3);
 for(let i=0;i<n;i++){
  const ph=S.photos[i];
  const cx=m+(i%cols)*(cw+gap),cy=top+Math.floor(i/cols)*(ch+gap);
  x.save();x.shadowColor='rgba(0,0,0,.16)';x.shadowBlur=u*1.4;x.shadowOffsetY=u*.5;
  x.fillStyle='#fff';rr(x,cx,cy,cw,ch,u*1.6);x.fill();x.restore();
  x.save();rr(x,cx+u,cy+u,cw-u*2,ch-textH-u*1.6,u*1.2);x.clip();
  drawPhoto(x,ph.img,cx+u,cy+u,cw-u*2,ch-textH-u*1.6);x.restore();
  if(i===n-1&&S.photos.length>12){
   x.fillStyle='rgba(10,25,32,.55)';rr(x,cx+u,cy+u,cw-u*2,ch-textH-u*1.6,u*1.2);x.fill();
   x.fillStyle='#fff';x.textAlign='center';font(x,u*5,900);
   x.fillText('+'+(S.photos.length-11),cx+cw/2,cy+(ch-textH)/2+u*1.8);
  }
  x.fillStyle='#2b2b2b';x.textAlign='left';
  let ty=cy+ch-textH+u*3.4;
  if(S.posterDates&&ph.date){font(x,u*2.8,700);x.globalAlpha=.6;
   x.fillText(ph.date,cx+u*1.8,ty);x.globalAlpha=1;ty+=u*3.8;}
  const cap=ph.caption||ph.name||'';
  if(cap){fitText(x,cap,cw-u*3.6,u*3.3,600);
   x.fillText(truncText(x,cap,cw-u*3.6),cx+u*1.8,ty);}
 }
 drawPosterFoot(x,W,H,m,u,'#2b2b2b');
}
function renderPoster(x,W,H){
 x.clearRect(0,0,W,H);
 if(!S.photos.length){bgGrad(x,W,H);x.fillStyle='#fff';x.textAlign='center';
  wrapText(x,t().emptyPreview,W/2,H*.48,W*.8,Math.min(W,H)*.05,700,Math.min(W,H)*.07);return;}
 ({year12:posterYear12,collage:posterCollage,mosaic:posterMosaic,diary:posterDiary}[S.posterLayout])(x,W,H);
 if(S.posterBorder){
  const u=Math.min(W,H)/100,m=posterMarginU(W,H),th=theme();
  x.strokeStyle=th.accent;x.lineWidth=Math.max(2,u*.34);
  x.strokeRect(m*.45,m*.45,W-m*.9,H-m*.9);
  x.globalAlpha=.5;x.lineWidth=Math.max(1,u*.14);
  x.strokeRect(m*.45+u*1.1,m*.45+u*1.1,W-m*.9-u*2.2,H-m*.9-u*2.2);
  x.globalAlpha=1;
 }
}
/* ---- poster export: PNG / native PDF / share ---- */
let lastPoster=null;
function posterFileName(ext){return `recapfilm-poster-${S.occasion}-${S.year}.${ext}`;}
async function renderPosterBlob(type){
 const [W,H]=POSTER_SIZES[S.posterSize];
 for(const scale of [1,.72,.5]){ // memory guard: step down if the device cannot allocate
  try{
   const c=document.createElement('canvas');
   c.width=Math.round(W*scale);c.height=Math.round(H*scale);
   renderPoster(c.getContext('2d'),c.width,c.height);
   const blob=await new Promise(r=>c.toBlob(r,type,type==='image/jpeg'?.92:undefined));
   c.width=c.height=0;
   if(blob&&blob.size>1000)return{blob,W:Math.round(W*scale),H:Math.round(H*scale)};
  }catch(e){}
 }
 return null;
}
function makePdf(jpeg,W,H){
 const pw=S.posterSize==='a4p'?595.28:S.posterSize==='a4l'?841.89:+(W*72/300).toFixed(2);
 const ph=S.posterSize==='a4p'?841.89:S.posterSize==='a4l'?595.28:+(H*72/300).toFixed(2);
 const enc=new TextEncoder(),parts=[];let len=0;const offsets=[0];
 const push=b=>{const u8=typeof b==='string'?enc.encode(b):b;parts.push(u8);len+=u8.length;};
 const obj=(num,body)=>{offsets[num]=len;push(`${num} 0 obj\n`);push(body);push('\nendobj\n');};
 push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
 obj(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
 offsets[4]=len;
 push(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`);
 push(jpeg);push('\nendstream\nendobj\n');
 const content=`q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
 obj(5,`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
 const xref=len;
 let table='xref\n0 6\n0000000000 65535 f \n';
 for(let i=1;i<=5;i++)table+=String(offsets[i]).padStart(10,'0')+' 00000 n \n';
 push(table);
 push(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
 return new Blob(parts,{type:'application/pdf'});
}
function posterStatus(msg,isError){
 const st=$('#posterStatus');if(!st)return;
 st.textContent=msg;st.classList.toggle('error',!!isError);if(msg)toast(msg);
}
async function exportPosterPng(){
 if(!S.photos.length){toast(t().autoNeedPhotos);switchTab('photos');return null;}
 const r=await renderPosterBlob('image/png');
 if(!r){posterStatus(t().posterFail,true);return null;}
 downloadBlob(r.blob,posterFileName('png'));
 lastPoster={blob:r.blob,ext:'png'};
 posterStatus(t().posterPngDone(fmtSize(r.blob.size),`${r.W}×${r.H}`));
 return r;
}
async function exportPosterPdf(){
 if(!S.photos.length){toast(t().autoNeedPhotos);switchTab('photos');return null;}
 const r=await renderPosterBlob('image/jpeg');
 if(!r){posterStatus(t().posterFail,true);return null;}
 const jpeg=new Uint8Array(await r.blob.arrayBuffer());
 const pdf=makePdf(jpeg,r.W,r.H);
 downloadBlob(pdf,posterFileName('pdf'));
 lastPoster={blob:pdf,ext:'pdf'};
 posterStatus(t().posterPdfDone(fmtSize(pdf.size)));
 return pdf;
}
async function sharePoster(){
 if(!S.photos.length){toast(t().autoNeedPhotos);switchTab('photos');return;}
 const r=await renderPosterBlob('image/png');
 if(!r){posterStatus(t().posterFail,true);return;}
 const file=new File([r.blob],posterFileName('png'),{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[file]})){
  try{await navigator.share({files:[file],title:S.title});return;}
  catch(e){if(e.name==='AbortError')return;}
 }
 downloadBlob(r.blob,file.name);toast(t().shareFail);
}
async function exportBoth(){
 const r=await exportPosterPng();
 if(!r)return;
 toast(t().bothDone);switchTab('export');exportVideo();
}
function posterAuto(){
 if(!S.photos.length){toast(t().autoNeedPhotos);switchTab('photos');return;}
 const n=S.photos.length;
 S.posterLayout=S.occasion!=='recap'?'collage':n>=10?'year12':n>=6?'mosaic':'diary';
 const autoTitle=occAutoTitle();
 if(autoTitle)S.title=autoTitle;
 if(!S.blessing.trim())S.blessing=(t().blessings[S.occasion]||[])[0]||'';
 saveSettings();syncInputs();buildPosterCards();renderPosterPreview();
 posterStatus(t().posterAutoDone);
}
/* ---- poster UI ---- */
function buildOccasionChips(){
 const wrap=$('#occasionChips');if(!wrap)return;wrap.innerHTML='';
 OCCASIONS.forEach(id=>{
  const b=document.createElement('button');b.type='button';b.className='chip';
  b.setAttribute('role','radio');b.setAttribute('aria-checked',S.occasion===id);
  b.dataset.occasion=id;b.textContent=t().occasions[id];
  b.onclick=()=>{S.occasion=id;saveSettings();buildOccasionChips();buildBlessingChips();
   renderPosterPreview();if(!$('#tab-poster').hidden)buildPosterCards();};
  wrap.appendChild(b);
 });
}
function buildBlessingChips(){
 const wrap=$('#blessingChips');if(!wrap)return;wrap.innerHTML='';
 (t().blessings[S.occasion]||[]).forEach(text=>{
  const b=document.createElement('button');b.type='button';b.className='chip';
  b.textContent=text;
  b.onclick=()=>{S.blessing=text;$('#blessingInput').value=text;saveSettings();renderPosterPreview();};
  wrap.appendChild(b);
 });
}
function buildPosterSizeChips(){
 const wrap=$('#posterSizeChips');if(!wrap)return;wrap.innerHTML='';
 Object.keys(POSTER_SIZES).forEach(id=>{
  const b=document.createElement('button');b.type='button';b.className='chip';
  b.setAttribute('role','radio');b.setAttribute('aria-checked',S.posterSize===id);
  b.dataset.posterSize=id;b.textContent=t().posterSizes[id];
  b.onclick=()=>{S.posterSize=id;saveSettings();buildPosterSizeChips();renderPosterPreview();};
  wrap.appendChild(b);
 });
}
function buildPosterCards(){
 const wrap=$('#posterCards');if(!wrap)return;wrap.innerHTML='';
 POSTER_LAYOUTS.forEach(id=>{
  const b=document.createElement('button');b.type='button';b.className='layout-card';
  b.setAttribute('role','radio');b.setAttribute('aria-checked',S.posterLayout===id);
  b.dataset.posterLayout=id;
  const cv=document.createElement('canvas');cv.width=270;cv.height=360;
  cv.setAttribute('aria-hidden','true');
  const name=document.createElement('span');name.className='lc-name';name.textContent=t().posterNames[id];
  const hint=document.createElement('span');hint.className='lc-hint';hint.textContent=t().posterHints[id];
  b.append(cv,name,hint);
  b.onclick=()=>{S.posterLayout=id;saveSettings();buildPosterCards();renderPosterPreview();};
  wrap.appendChild(b);
  const keep=S.posterLayout;S.posterLayout=id;
  renderPoster(cv.getContext('2d'),270,360);
  S.posterLayout=keep;
 });
}
function renderPosterPreview(){
 const c=$('#posterCanvas');if(!c)return;
 const [W,H]=POSTER_SIZES[S.posterSize];
 const scale=Math.min(1,760/Math.max(W,H));
 c.width=Math.round(W*scale);c.height=Math.round(H*scale);
 renderPoster(c.getContext('2d'),c.width,c.height);
 c.setAttribute('aria-label',t().posterPreviewLabel);
 $('#posterWrap').style.maxWidth=W>H?'640px':'430px';
 $('#posterSizeInfo').textContent=t().posterSizeInfo(t().posterSizes[S.posterSize],`${W}×${H}`);
 $('#posterHint').textContent=t().posterHints[S.posterLayout];
 const ms=occMilestone();
 $('#occMilestoneHint').textContent=S.occasion==='recap'?''
  :(S.occDate?[ms.line1,ms.line2].filter(Boolean).join(' · '):t().occHintNone);
}
function buildPosterUI(){
 buildOccasionChips();buildBlessingChips();buildPosterSizeChips();renderPosterPreview();
 if(!$('#tab-poster').hidden)buildPosterCards();
}


/* ================= storybook engine (相片 / 劇本共用) ================= */
const STORY_TEMPLATES=['anniversary','birthday','child','travel','church','school'];
const ART_STYLES=['picture','watercolor','anime','film','chibi','photo'];
const AUDIENCES=['child','family','teen','adult'];
function splitSentences(text){
 const parts=String(text||'').replace(/\s+/g,' ').trim()
  .match(/[^。！？.!?；;]+[。！？.!?；;]?/g);
 return (parts||[]).map(s=>s.trim()).filter(Boolean);
}
function pageDuration(p){
 if(p.dur>0)return p.dur;
 if(p.audio?.duration)return Math.max(2.5,p.audio.duration+0.7);
 const chars=[...String(p.text||'')].length;
 return clamp(2.2+chars/4.2,3,14);
}
function assignEpisodes(){
 const st=S.story;let ep=0,cum=0;
 st.pages.forEach(p=>{
  const d=pageDuration(p);
  if(st.episodeMins>0&&cum>0&&cum+d>st.episodeMins*60){ep++;cum=0;}
  p.ep=ep;cum+=d;
 });
 return ep+1;
}
function storySegments(){
 const st=S.story;assignEpisodes();
 const pages=st.pages.filter(p=>st.episode<0||p.ep===st.episode);
 const segs=[{kind:'cover',dur:2.6}];
 pages.forEach(p=>segs.push({kind:'page',page:p,dur:pageDuration(p)}));
 segs.push({kind:'end',dur:2.6});
 let t0=0;segs.forEach(s=>{s.start=t0;t0+=s.dur;});
 return{segs,total:t0,pages};
}
function sentenceAt(seg,localT){
 if(seg.kind!=='page')return'';
 const sents=splitSentences(seg.page.text);
 if(!sents.length)return'';
 const weights=sents.map(s=>Math.max(4,[...s].length));
 const totalW=weights.reduce((a,b)=>a+b,0);
 const span=Math.max(.5,seg.dur-.7),at=clamp((localT-.35)/span,0,.999);
 let acc=0;
 for(let i=0;i<sents.length;i++){acc+=weights[i]/totalW;if(at<acc)return sents[i];}
 return sents[sents.length-1];
}
function splitScript(text){
 const maxChars=S.story.audience==='child'?55:S.story.audience==='family'?90:130;
 const lines=String(text||'').replace(/\r\n/g,'\n').split('\n');
 const blocks=[];let chapter='',buf=[];
 const flush=()=>{const t=buf.join('\n').trim();if(t)blocks.push({chapter,text:t});buf=[];};
 for(const line of lines){
  const s=line.trim();
  if(/^(第.{1,8}[章回節集].*|Chapter\s+\d+.*|#{1,3}\s+.+)$/i.test(s)&&s.length<=40){
   flush();chapter=s.replace(/^#+\s*/,'');continue;
  }
  if(/^(-{3,}|\*{3,}|—{3,})$/.test(s)){flush();continue;}
  if(!s){flush();continue;}
  buf.push(s);
 }
 flush();
 const pages=[];
 for(const b of blocks){
  const sents=splitSentences(b.text);
  let cur='';
  const push=()=>{if(cur.trim())pages.push({chapter:b.chapter,text:cur.trim()});cur='';};
  for(const sent of sents){
   if(cur&&[...cur].length+[...sent].length>maxChars)push();
   cur+=sent;
   if([...cur].length>=maxChars)push();
  }
  push();
 }
 // merge very short pages with the next when it fits
 const merged=[];
 for(const p of pages){
  const last=merged[merged.length-1];
  if(last&&[...last.text].length<22&&last.chapter===p.chapter&&
     [...last.text].length+[...p.text].length<=maxChars)last.text+=p.text;
  else merged.push({...p});
 }
 return merged;
}
function storyDraft(){
 const st=S.story;
 if(st.source==='photos'){
  if(!S.photos.length){toast(t().autoNeedPhotos);switchTab('photos');return;}
  st.pages=S.photos.map((ph,i)=>({id:uid++,photoIndex:i,
   title:ph.name||'',date:ph.date||'',
   text:t().templatePage(ph.date||'',ph.caption||''),
   dur:0,seed:i+1,chapter:'',audio:null}));
 }else{
  if(!st.script.trim()){storyStatus(t().scriptNeedText,true);return;}
  const parts=splitScript(st.script);
  if(!parts.length){storyStatus(t().scriptNeedText,true);return;}
  let lastChapter='';
  st.pages=parts.map((p,i)=>{
   const title=p.chapter&&p.chapter!==lastChapter?p.chapter:'';
   lastChapter=p.chapter;
   return{id:uid++,photoIndex:(st.style==='photo'&&S.photos.length)?i%S.photos.length:-1,
    title,date:'',text:p.text,dur:0,seed:i+1,chapter:p.chapter,audio:null};
  });
 }
 st.pageIdx=0;st.playT=0;st.playing=false;
 saveStory();buildStoryEpisodeSelect();renderStoryPages();renderStoryPreview();
 storyStatus(t().storyDraftDone(st.pages.length));
}
function styleArt(x,px,py,w,h,seed,style){
 const palettes={
  picture:['#f7c873','#f2a65a','#7fb069','#386641'],
  watercolor:['#cfe8f5','#a8c8e0','#b7d3a8','#6a9a7d'],
  anime:['#7ec8f7','#4a90d9','#ffd166','#2e6b4f'],
  film:['#2b3a4a','#43586b','#c98f4e','#141c24'],
  chibi:['#ffe5ec','#ffc2d4','#b5e48c','#5a9a68'],
  photo:['#f7c873','#f2a65a','#7fb069','#386641']};
 const pal=palettes[style]||palettes.picture;
 const rnd=(s=>()=>{s=(s*9301+49297)%233280;return s/233280;})(seed*7919+13);
 x.save();x.beginPath();x.rect(px,py,w,h);x.clip();
 const g=x.createLinearGradient(0,py,0,py+h);
 g.addColorStop(0,pal[0]);g.addColorStop(.65,pal[1]);g.addColorStop(1,pal[3]);
 x.globalAlpha=style==='watercolor'?.82:1;
 x.fillStyle=g;x.fillRect(px,py,w,h);
 if(style==='watercolor'){for(let i=0;i<26;i++){x.globalAlpha=.12+rnd()*.16;
  x.fillStyle=pal[i%4];x.beginPath();
  x.ellipse(px+rnd()*w,py+rnd()*h,w*(.06+rnd()*.16),h*(.04+rnd()*.1),rnd()*3,0,7);x.fill();}
  x.globalAlpha=.9;}
 // sun / moon
 const sx=px+w*(.18+rnd()*.6),sy=py+h*(.16+rnd()*.18),sr=Math.min(w,h)*(style==='chibi'?.17:.11);
 x.fillStyle=style==='film'?'#e8dcc0':'#fff3d6';
 x.beginPath();x.arc(sx,sy,sr,0,7);x.fill();
 if(style==='chibi'){x.fillStyle='#8a5a3b';
  x.beginPath();x.arc(sx-sr*.35,sy-sr*.1,sr*.09,0,7);x.arc(sx+sr*.35,sy-sr*.1,sr*.09,0,7);x.fill();
  x.strokeStyle='#8a5a3b';x.lineWidth=Math.max(2,sr*.07);
  x.beginPath();x.arc(sx,sy+sr*.15,sr*.4,.15*Math.PI,.85*Math.PI);x.stroke();}
 // stars / sparkles
 x.fillStyle='#ffffff';
 for(let i=0;i<(style==='anime'?40:16);i++){x.globalAlpha=.35+rnd()*.6;
  x.beginPath();x.arc(px+rnd()*w,py+rnd()*h*.45,1+rnd()*2.6,0,7);x.fill();}
 x.globalAlpha=1;
 // hills
 for(let layer=0;layer<3;layer++){
  x.fillStyle=pal[2+ (layer===2?1:0)];
  x.globalAlpha=.45+layer*.27;
  x.beginPath();x.moveTo(px,py+h);
  const base=py+h*(.58+layer*.14);
  for(let i=0;i<=6;i++){
   const hx=px+w*i/6,hy=base-rnd()*h*.16;
   if(style==='chibi')x.quadraticCurveTo(hx-w/12,hy-h*.08,hx,hy);
   else x.lineTo(hx,hy);
  }
  x.lineTo(px+w,py+h);x.closePath();x.fill();
 }
 x.globalAlpha=1;
 // house + tree (original simple shapes)
 const hx=px+w*(.14+rnd()*.55),hy=py+h*.78,hw=w*.17,hh=h*.16;
 x.fillStyle='#fff8ec';x.fillRect(hx,hy-hh,hw,hh);
 x.fillStyle=pal[3];x.beginPath();
 x.moveTo(hx-hw*.14,hy-hh);x.lineTo(hx+hw/2,hy-hh*1.62);x.lineTo(hx+hw*1.14,hy-hh);
 x.closePath();x.fill();
 x.fillStyle='#ffd166';x.fillRect(hx+hw*.38,hy-hh*.62,hw*.24,hh*.62);
 const tx=hx+hw*1.45;
 x.fillStyle='#7a4a2b';x.fillRect(tx,hy-hh*.7,w*.018,hh*.7);
 x.fillStyle=pal[2];x.beginPath();x.arc(tx+w*.009,hy-hh*.95,Math.min(w,h)*.085,0,7);x.fill();
 if(style==='film'){const v=x.createRadialGradient(px+w/2,py+h/2,Math.min(w,h)*.35,px+w/2,py+h/2,Math.max(w,h)*.75);
  v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');
  x.fillStyle=v;x.fillRect(px,py,w,h);}
 if(style==='anime'){x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=2;
  for(let i=0;i<7;i++){x.beginPath();const ly=py+rnd()*h*.5;
   x.moveTo(px,ly);x.lineTo(px+w*(.2+rnd()*.3),ly-h*.06);x.stroke();}}
 x.restore();
}
function storyPhotoOf(page){
 if(page.photoIndex>=0&&S.photos[page.photoIndex])return S.photos[page.photoIndex];
 return null;
}
function drawStoryCover(x,W,H){
 const th=theme(),cover=coverPhoto(),st=S.story;
 if(cover&&st.source==='photos')drawPhoto(x,cover.img,0,0,W,H,'cover');
 else if(cover&&st.style==='photo')drawPhoto(x,cover.img,0,0,W,H,'cover');
 else styleArt(x,0,0,W,H,3,st.style);
 x.fillStyle='rgba(8,24,32,.46)';x.fillRect(0,0,W,H);
 const hd=posterHeader();
 x.fillStyle='#fff';x.textAlign='center';
 font(x,W*.038,800);x.globalAlpha=.92;
 const kicker=st.source==='script'?t().storySources.script:
  (S.occasion!=='recap'?hd.kicker:t().storyTemplates[st.template]);
 x.fillText(kicker.toUpperCase(),W/2,H*.3);x.globalAlpha=1;
 const title=(S.occasion!=='recap'&&S.occNames.trim()&&st.source==='photos')
  ?S.occNames.trim():S.title;
 wrapText(x,title,W/2,H*.4,W*.86,fitText(x,title,W*.86,W*.088,900),900,W*.105);
 const sub=st.source==='photos'?(hd.line||t().templateOpen[st.template]):S.subtitle;
 if(sub){font(x,W*.042,700);x.globalAlpha=.95;
  wrapText(x,sub,W/2,H*.4+W*.17,W*.82,W*.042,700,W*.06);x.globalAlpha=1;}
 if(S.blessing.trim()&&st.source==='photos'){
  font(x,W*.04,600);x.globalAlpha=.92;
  wrapText(x,S.blessing.trim(),W/2,H*.86,W*.82,W*.04,600,W*.058);x.globalAlpha=1;}
}
function drawStoryEnd(x,W,H){
 const th=theme();bgGrad(x,W,H);
 x.fillStyle='#fff';x.textAlign='center';
 font(x,W*.13,900);shadowText(x,'✓',W/2,H*.42);
 wrapText(x,S.endText,W/2,H*.53,W*.86,fitText(x,S.endText,W*.86,W*.066,800),800,W*.085);
 if(S.blessing.trim()){font(x,W*.04,600);x.globalAlpha=.92;
  wrapText(x,S.blessing.trim(),W/2,H*.53+W*.13,W*.82,W*.04,600,W*.058);x.globalAlpha=1;}
 font(x,W*.036,600);x.globalAlpha=.8;
 x.fillText(`${S.title} · ${S.year}`,W/2,H*.9);x.globalAlpha=1;
}
function drawStoryPage(x,W,H,seg,pageNo,pageCount){
 const th=theme(),p=seg.page,st=S.story;
 x.fillStyle=th.paper;x.fillRect(0,0,W,H);
 const m=Math.min(W,H)*.055,landscape=W>H;
 const photo=storyPhotoOf(p);
 let tx,ty,tw;
 if(landscape){
  const pw=W*.54,ph=H-m*2;
  x.save();rr(x,m,m,pw,ph,16);x.clip();
  if(photo)drawPhoto(x,photo.img,m,m,pw,ph);
  else styleArt(x,m,m,pw,ph,p.seed,st.style);
  x.restore();
  tx=m+pw+m*.8;ty=m+H*.1;tw=W-tx-m;
 }else{
  const pw=W-m*2,ph=H*.52;
  x.save();rr(x,m,m,pw,ph,16);x.clip();
  if(photo)drawPhoto(x,photo.img,m,m,pw,ph);
  else styleArt(x,m,m,pw,ph,p.seed,st.style);
  x.restore();
  tx=m;ty=m+ph+H*.055;tw=pw;
 }
 x.fillStyle='#2b2b2b';x.textAlign='left';
 if(p.chapter||p.title){
  const ttl=p.title||p.chapter;
  fitText(x,ttl,tw,Math.min(W,H)*.052,800);
  x.fillText(truncText(x,ttl,tw),tx,ty);ty+=Math.min(W,H)*.062;
 }
 if(p.date){font(x,Math.min(W,H)*.034,700);x.globalAlpha=.6;
  x.fillText(p.date,tx,ty);x.globalAlpha=1;ty+=Math.min(W,H)*.05;}
 const size=Math.min(W,H)*(st.audience==='child'?.052:.044);
 x.fillStyle='#222';
 wrapTextLeft(x,p.text,tx,ty,tw,size,600,size*1.45);
 x.fillStyle='rgba(0,0,0,.5)';x.textAlign='right';
 font(x,Math.min(W,H)*.032,700);
 x.fillText(`${pageNo} / ${pageCount}`,W-m,H-m*.55);
}
function wrapTextLeft(x,text,px,y,maxW,size,weight,lh){
 font(x,size,weight);x.textAlign='left';
 const chars=[...String(text||'')];let line='',yy=y;
 for(const ch of chars){
  if(ch==='\n'){x.fillText(line,px,yy);line='';yy+=lh;continue;}
  if(x.measureText(line+ch).width>maxW&&line){x.fillText(line,px,yy);line=ch;yy+=lh;}
  else line+=ch;
 }
 if(line)x.fillText(line,px,yy);
 return yy;
}
function drawStorySeg(x,W,H,seg,idx,segs){
 if(seg.kind==='cover')drawStoryCover(x,W,H);
 else if(seg.kind==='end')drawStoryEnd(x,W,H);
 else drawStoryPage(x,W,H,seg,idx,segs.length-2);
}
function renderStoryFrame(x,W,H,timeSec){
 const{segs,total}=storySegments();
 x.clearRect(0,0,W,H);
 if(!S.story.pages.length){bgGrad(x,W,H);x.fillStyle='#fff';x.textAlign='center';
  wrapText(x,t().storyNeedPages,W/2,H*.48,W*.8,W*.045,700,W*.065);return;}
 const tt=clamp(timeSec,0,total-.001);
 let idx=segs.findIndex(s=>tt<s.start+s.dur);
 if(idx<0)idx=segs.length-1;
 const seg=segs[idx],local=tt-seg.start,flipDur=.7;
 if(local>seg.dur-flipDur&&idx<segs.length-1&&!S.reduceMotion){
  const ft=ease((local-(seg.dur-flipDur))/flipDur);
  drawStorySeg(x,W,H,segs[idx+1],idx+1,segs);
  x.save();
  x.translate(W/2,0);x.transform(Math.max(.03,Math.cos(ft*Math.PI/2)),0,-ft*.06,1,0,0);
  x.translate(-W/2,0);
  drawStorySeg(x,W,H,seg,idx,segs);
  const g=x.createLinearGradient(0,0,W,0);
  g.addColorStop(0,`rgba(0,0,0,${.3*ft})`);g.addColorStop(.6,'rgba(0,0,0,0)');
  g.addColorStop(1,`rgba(0,0,0,${.22*ft})`);
  x.fillStyle=g;x.fillRect(0,0,W,H);
  x.restore();
 }else drawStorySeg(x,W,H,seg,idx,segs);
 // burned subtitle on top (flip never covers it)
 const sent=sentenceAt(seg,local);
 if(sent){
  const size=Math.min(W,H)*.042;
  font(x,size,800);
  const lines=[];let line='';
  for(const ch of [...sent]){
   if(x.measureText(line+ch).width>W*.86&&line){lines.push(line);line=ch;}
   else line+=ch;
  }
  if(line)lines.push(line);
  const bh=lines.length*size*1.35+size*.9,by=H-bh-Math.min(W,H)*.03;
  x.fillStyle='rgba(8,20,28,.78)';
  rr(x,W*.05,by,W*.9,bh,14);x.fill();
  x.fillStyle='#fff';x.textAlign='center';
  lines.forEach((ln,i)=>x.fillText(ln,W/2,by+size*1.15+i*size*1.35));
 }
}
function srtTime(sec){
 const ms=Math.round((sec%1)*1000),s=Math.floor(sec);
 const p2=n=>String(n).padStart(2,'0');
 return `${p2(Math.floor(s/3600))}:${p2(Math.floor(s/60)%60)}:${p2(s%60)},${String(ms).padStart(3,'0')}`;
}
function buildSrt(){
 const{segs}=storySegments();let n=0,out='';
 for(const seg of segs){
  if(seg.kind!=='page')continue;
  const sents=splitSentences(seg.page.text);
  const weights=sents.map(s=>Math.max(4,[...s].length));
  const totalW=weights.reduce((a,b)=>a+b,0)||1;
  let at=seg.start+.35;const span=Math.max(.5,seg.dur-.7);
  sents.forEach((sent,i)=>{
   const d=span*weights[i]/totalW;
   out+=`${++n}\n${srtTime(at)} --> ${srtTime(at+d)}\n${sent}\n\n`;
   at+=d;
  });
 }
 return out;
}

/* ---- story voice: per-page recording / whole narration / TTS preview ---- */
let recState=null; // {page,recorder,chunks,stream}
async function decodeAudio(blob){
 const ctx=new (window.AudioContext||window.webkitAudioContext)();
 try{return await ctx.decodeAudioData(await blob.arrayBuffer());}
 finally{try{await ctx.close();}catch(e){}}
}
async function setPageAudio(page,blob){
 const buffer=await decodeAudio(blob);
 if(page.audio?.url)URL.revokeObjectURL(page.audio.url);
 page.audio={blob,buffer,duration:buffer.duration,url:URL.createObjectURL(blob)};
}
async function toggleRecord(page,btn){
 if(recState&&recState.page===page){
  recState.recorder.stop();return;
 }
 if(recState){storyStatus(t().recFail,true);return;}
 try{
  const stream=await navigator.mediaDevices.getUserMedia({audio:true});
  const recorder=new MediaRecorder(stream);
  const chunks=[];
  recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  recorder.onstop=async()=>{
   stream.getTracks().forEach(tr=>tr.stop());
   const blob=new Blob(chunks,{type:recorder.mimeType||'audio/webm'});
   recState=null;
   try{await setPageAudio(page,blob);
    storyStatus(t().recDone(page.audio.duration.toFixed(1)));
   }catch(e){storyStatus(t().recFail,true);}
   renderStoryPages();renderStoryPreview();
  };
  recState={page,recorder,chunks,stream};
  recorder.start();
  btn.innerHTML=`<span class="rec-dot">●</span> ${t().recStop}`;
 }catch(e){storyStatus(t().recFail,true);}
}
function playPageAudio(page){
 if(!page.audio)return;
 if(page.audio.url){new Audio(page.audio.url).play().catch(()=>{});return;}
 if(page.audio.buffer){
  const ctx=new (window.AudioContext||window.webkitAudioContext)();
  const src=ctx.createBufferSource();src.buffer=page.audio.buffer;
  src.connect(ctx.destination);src.start();
  src.onended=()=>ctx.close().catch(()=>{});
 }
}
function speakText(text){
 if(!('speechSynthesis' in window)||!text)return;
 speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(text);
 const lang=S.story.ttsLang;
 const want=lang==='yue'?['yue','zh-hk','zh_hk']:lang==='zh'?['zh-cn','zh-tw','zh']:['en'];
 const voices=speechSynthesis.getVoices();
 const voice=voices.find(v=>want.some(w=>v.lang.toLowerCase().startsWith(w)));
 if(voice){u.voice=voice;u.lang=voice.lang;}
 else u.lang=lang==='yue'?'yue-HK':lang==='zh'?'zh-CN':'en-US';
 u.rate=S.story.audience==='child'?.85:.95;
 speechSynthesis.speak(u);
}
function sliceBuffer(ctx,buffer,startSec,durSec){
 const rate=buffer.sampleRate;
 const start=Math.floor(startSec*rate),len=Math.max(1,Math.floor(durSec*rate));
 const out=ctx.createBuffer(buffer.numberOfChannels,len,rate);
 for(let ch=0;ch<buffer.numberOfChannels;ch++){
  const src=buffer.getChannelData(ch),dst=out.getChannelData(ch);
  for(let i=0;i<len;i++)dst[i]=src[start+i]||0;
 }
 return out;
}
async function wholeAudioSplit(file){
 const st=S.story;
 if(!st.pages.length){storyStatus(t().storyNeedPages,true);return;}
 try{
  const buffer=await decodeAudio(file);
  const ctx=new (window.AudioContext||window.webkitAudioContext)();
  const weights=st.pages.map(p=>pageDuration({...p,audio:null}));
  const totalW=weights.reduce((a,b)=>a+b,0);
  let at=0;
  st.pages.forEach((p,i)=>{
   const d=buffer.duration*weights[i]/totalW;
   const sliced=sliceBuffer(ctx,buffer,at,d);
   p.audio={blob:null,buffer:sliced,duration:sliced.duration,url:null};
   at+=d;
  });
  await ctx.close();
  storyStatus(t().wholeAudioDone(st.pages.length));
  renderStoryPages();renderStoryPreview();
 }catch(e){storyStatus(t().recFail,true);}
}
/* ---- story export ---- */
let storyCancelFlag=false,lastStoryExport=null;
function flipSynth(ctx,dest,when){
 const dur=.45,rate=ctx.sampleRate;
 const buf=ctx.createBuffer(1,rate*dur,rate),d=buf.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);
 const src=ctx.createBufferSource();src.buffer=buf;
 const bp=ctx.createBiquadFilter();bp.type='bandpass';bp.Q.value=1.1;
 bp.frequency.setValueAtTime(1400,when);
 bp.frequency.exponentialRampToValueAtTime(420,when+dur);
 const g=ctx.createGain();
 g.gain.setValueAtTime(0,when);
 g.gain.linearRampToValueAtTime(.14,when+.07);
 g.gain.linearRampToValueAtTime(0,when+dur);
 src.connect(bp).connect(g).connect(dest);
 src.start(when);
}
async function exportStoryVideo(){
 const st=S.story;
 if(!st.pages.length){storyStatus(t().storyNeedPages,true);return;}
 if(S.exporting)return;
 const info=mimeInfo(pickMime());
 if(!info){storyStatus(t().probeNoRec,true);return;}
 const{segs,total}=storySegments();
 S.exporting=true;storyCancelFlag=false;
 $('#exportStoryVideoBtn').disabled=true;
 $('#storyProgressWrap').hidden=false;$('#storyResult').hidden=true;
 const[W,H]=RATIOS[S.ratio];
 const c=document.createElement('canvas');c.width=W;c.height=H;
 const x=c.getContext('2d');
 let stream;
 try{stream=c.captureStream(30);}catch(e){finishStoryFail();return;}
 let audioCtx=null;
 try{
  audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  const dest=audioCtx.createMediaStreamDestination();
  const t0=audioCtx.currentTime+.15;
  const narrationSegs=segs.filter(s=>s.kind==='page'&&s.page.audio?.buffer);
  narrationSegs.forEach(seg=>{
   const src=audioCtx.createBufferSource();src.buffer=seg.page.audio.buffer;
   const g=audioCtx.createGain();g.gain.value=1;
   src.connect(g).connect(dest);
   src.start(t0+seg.start+.35);
  });
  if(S.music){
   const src=audioCtx.createBufferSource();src.buffer=S.music.buffer;src.loop=true;
   const g=audioCtx.createGain();
   const vol=((+$('#musicVolRange').value)/100)*.55;
   g.gain.setValueAtTime(0,t0);
   g.gain.linearRampToValueAtTime(vol,t0+.8);
   narrationSegs.forEach(seg=>{ // duck under narration
    const a=t0+seg.start,b=t0+seg.start+seg.dur;
    g.gain.setValueAtTime(vol,Math.max(t0,a-.3));
    g.gain.linearRampToValueAtTime(vol*.22,a+.15);
    g.gain.setValueAtTime(vol*.22,Math.max(a+.15,b-.3));
    g.gain.linearRampToValueAtTime(vol,b+.2);
   });
   g.gain.setValueAtTime(vol,t0+Math.max(.8,total-1.2));
   g.gain.linearRampToValueAtTime(0,t0+total);
   src.connect(g).connect(dest);src.start(t0);
  }
  if(st.flipSound)segs.slice(0,-1).forEach(seg=>flipSynth(audioCtx,dest,t0+seg.start+seg.dur-.7));
  if(!narrationSegs.length&&!S.music&&!st.flipSound){
   const osc=audioCtx.createOscillator(),g=audioCtx.createGain();
   g.gain.value=0;osc.connect(g).connect(dest);osc.start(t0);osc.stop(t0+total);
  }
  dest.stream.getAudioTracks().forEach(tr=>stream.addTrack(tr));
 }catch(e){audioCtx=null;}
 let rec;
 try{rec=new MediaRecorder(stream,{mimeType:info.mime||undefined,videoBitsPerSecond:8000000});}
 catch(e){try{rec=new MediaRecorder(stream);}catch(e2){finishStoryFail();return;}}
 const chunks=[];
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
 const done=new Promise(res=>rec.onstop=res);
 rec.start(250);
 const startMs=performance.now();
 await new Promise(res=>{
  const step=()=>{
   const elapsed=(performance.now()-startMs)/1000;
   if(storyCancelFlag||elapsed>=total){res();return;}
   renderStoryFrame(x,W,H,elapsed);
   const pct=Math.min(100,Math.round(elapsed/total*100));
   $('#storyProgressFill').style.width=pct+'%';
   $('#storyProgressBar').setAttribute('aria-valuenow',pct);
   $('#storyProgressText').textContent=t().exporting(pct);
   requestAnimationFrame(step);
  };
  step();
 });
 renderStoryFrame(x,W,H,total-.01);
 try{rec.stop();}catch(e){}
 if(audioCtx)try{await audioCtx.close();}catch(e){}
 await done;
 S.exporting=false;$('#exportStoryVideoBtn').disabled=false;
 $('#storyProgressWrap').hidden=true;
 if(storyCancelFlag){storyStatus(t().exportCancelled);return;}
 const blob=new Blob(chunks,{type:info.mime||('video/'+info.ext)});
 if(!blob.size){finishStoryFail();return;}
 lastStoryExport={blob,ext:info.ext,label:info.label};
 const url=URL.createObjectURL(blob);
 $('#storyResultVideo').src=url;
 const dl=$('#storyDownloadLink');dl.href=url;
 dl.download=`recapfilm-storybook-${S.year}.${info.ext}`;
 $('#storyResultInfo').textContent=
  t().exportDone(info.label,fmtSize(blob.size))+` · ${W}×${H} · ${total.toFixed(1)}s`;
 $('#storyResult').hidden=false;
 storyStatus(t().exportDone(info.label,fmtSize(blob.size)));
}
function finishStoryFail(){
 S.exporting=false;$('#exportStoryVideoBtn').disabled=false;
 $('#storyProgressWrap').hidden=true;
 storyStatus(t().exportFail,true);
}
function makePdfMulti(images,pw,ph){
 const enc=new TextEncoder(),parts=[];let len=0;const offsets={};
 const push=b=>{const u8=typeof b==='string'?enc.encode(b):b;parts.push(u8);len+=u8.length;};
 const obj=(num,body)=>{offsets[num]=len;push(`${num} 0 obj\n`);push(body);push('\nendobj\n');};
 const n=images.length;
 const pageObj=i=>3+i*3,imgObj=i=>4+i*3,contentObj=i=>5+i*3;
 push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,`<< /Type /Pages /Kids [${images.map((_,i)=>pageObj(i)+' 0 R').join(' ')}] /Count ${n} >>`);
 images.forEach((im,i)=>{
  obj(pageObj(i),`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 ${imgObj(i)} 0 R >> >> /Contents ${contentObj(i)} 0 R >>`);
  offsets[imgObj(i)]=len;
  push(`${imgObj(i)} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${im.W} /Height ${im.H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.jpeg.length} >>\nstream\n`);
  push(im.jpeg);push('\nendstream\nendobj\n');
  const content=`q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
  obj(contentObj(i),`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
 });
 const totalObjs=2+n*3,xref=len;
 let table=`xref\n0 ${totalObjs+1}\n0000000000 65535 f \n`;
 for(let i=1;i<=totalObjs;i++)table+=String(offsets[i]).padStart(10,'0')+' 00000 n \n';
 push(table);
 push(`trailer\n<< /Size ${totalObjs+1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
 return new Blob(parts,{type:'application/pdf'});
}
async function exportStoryPdf(){
 const st=S.story;
 if(!st.pages.length){storyStatus(t().storyNeedPages,true);return;}
 const{segs}=storySegments();
 const landscape=S.ratio==='16:9';
 const W=landscape?1754:1240,H=landscape?1240:1754; // A4 @150dpi
 const images=[];
 for(let i=0;i<segs.length;i++){
  const c=document.createElement('canvas');c.width=W;c.height=H;
  drawStorySeg(c.getContext('2d'),W,H,segs[i],i,segs);
  const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));
  c.width=c.height=0;
  if(!blob){storyStatus(t().posterFail,true);return;}
  images.push({jpeg:new Uint8Array(await blob.arrayBuffer()),W,H});
 }
 const pdf=makePdfMulti(images,landscape?841.89:595.28,landscape?595.28:841.89);
 downloadBlob(pdf,`recapfilm-storybook-${S.year}.pdf`);
 storyStatus(t().storyPdfDone(fmtSize(pdf.size)));
}
function exportSrt(){
 if(!S.story.pages.length){storyStatus(t().storyNeedPages,true);return;}
 downloadBlob(new Blob(['\ufeff'+buildSrt()],{type:'text/plain;charset=utf-8'}),
  `recapfilm-storybook-${S.year}.srt`);
 storyStatus(t().srtDone);
}
function exportNarrationScript(){
 const st=S.story;
 if(!st.pages.length){storyStatus(t().storyNeedPages,true);return;}
 const{segs}=storySegments();
 let out=`${S.title}\n${S.subtitle}\n`;
 if(st.characters.trim())out+=`\n[${t().charactersLabel}]\n${st.characters}\n`;
 segs.forEach((seg,i)=>{
  if(seg.kind==='cover')out+=`\n[${t().storyCover}] ${S.title}\n`;
  else if(seg.kind==='end')out+=`\n[${t().storyEnd}] ${S.endText}\n`;
  else out+=`\n[${t().storyPage(i,segs.length-2)}${seg.page.chapter?' · '+seg.page.chapter:''}]\n${seg.page.text}\n`;
 });
 downloadBlob(new Blob(['\ufeff'+out],{type:'text/plain;charset=utf-8'}),
  `recapfilm-storybook-script-${S.year}.txt`);
 storyStatus(t().scriptDone);
}
async function exportStoryCover(){
 const[W,H]=RATIOS[S.ratio];
 const c=document.createElement('canvas');c.width=W*1.5;c.height=H*1.5;
 drawStoryCover(c.getContext('2d'),c.width,c.height);
 const blob=await new Promise(r=>c.toBlob(r,'image/png'));
 if(!blob){storyStatus(t().posterFail,true);return;}
 downloadBlob(blob,`recapfilm-storybook-cover-${S.year}.png`);
 storyStatus(t().storyCoverDone);
}
async function shareStory(){
 if(!lastStoryExport)return;
 const file=new File([lastStoryExport.blob],
  `recapfilm-storybook-${S.year}.${lastStoryExport.ext}`,{type:lastStoryExport.blob.type});
 if(navigator.canShare&&navigator.canShare({files:[file]})){
  try{await navigator.share({files:[file],title:S.title});return;}
  catch(e){if(e.name==='AbortError')return;}
 }
 downloadBlob(lastStoryExport.blob,file.name);toast(t().shareFail);
}
function storyStatus(msg,isError){
 const st=$('#storyStatus');if(!st)return;
 st.textContent=msg;st.classList.toggle('error',!!isError);if(msg)toast(msg);
}
/* ---- story UI ---- */
function chipRow(wrapId,ids,current,labelFn,onPick,dataKey){
 const wrap=$(wrapId);if(!wrap)return;wrap.innerHTML='';
 ids.forEach(id=>{
  const b=document.createElement('button');b.type='button';b.className='chip';
  b.setAttribute('role','radio');b.setAttribute('aria-checked',current===id);
  if(dataKey)b.dataset[dataKey]=id;
  b.textContent=labelFn(id);
  b.onclick=()=>onPick(id);
  wrap.appendChild(b);
 });
}
function buildStoryChips(){
 const st=S.story;
 chipRow('#storySourceChips',['photos','script'],st.source,
  id=>t().storySources[id],id=>{st.source=id;saveStory();buildStoryChips();syncStoryVisibility();},'storySource');
 chipRow('#storyTemplateChips',STORY_TEMPLATES,st.template,
  id=>t().storyTemplates[id],id=>{st.template=id;saveStory();buildStoryChips();renderStoryPreview();},'storyTemplate');
 chipRow('#artStyleChips',ART_STYLES,st.style,
  id=>t().artStyles[id],id=>{st.style=id;saveStory();buildStoryChips();renderStoryPages();renderStoryPreview();},'artStyle');
 const aud=$('#audienceSelect');aud.innerHTML='';
 AUDIENCES.forEach(id=>{const o=document.createElement('option');
  o.value=id;o.textContent=t().audiences[id];aud.appendChild(o);});
 aud.value=st.audience;
 $('#episodeSelect').value=String(st.episodeMins);
 $$('#storyRatioChips .chip').forEach(c=>
  c.setAttribute('aria-checked',c.dataset.storyRatio===S.ratio));
}
function syncStoryVisibility(){
 const isScript=S.story.source==='script';
 $('#scriptBox').hidden=!isScript;
 $('#storyTemplateField').hidden=isScript;
}
function buildStoryEpisodeSelect(){
 const sel=$('#storyEpisodeSelect');if(!sel)return;
 const count=assignEpisodes();
 sel.innerHTML='';
 const all=document.createElement('option');all.value='-1';all.textContent=t().episodeAll;
 sel.appendChild(all);
 if(count>1)for(let i=0;i<count;i++){
  const o=document.createElement('option');o.value=i;o.textContent=t().episodeNo(i+1);
  sel.appendChild(o);
 }
 sel.value=String(S.story.episode);
 if(sel.value==='') {S.story.episode=-1;sel.value='-1';}
}
function renderStoryPages(){
 const list=$('#storyPageList');if(!list)return;list.innerHTML='';
 const st=S.story;
 st.pages.forEach((p,i)=>{
  const li=document.createElement('li');
  li.className='story-page'+(st.pageIdx===i+1?' current':'');
  const head=document.createElement('div');head.className='story-page-head';
  const photo=storyPhotoOf(p);
  if(photo){const img=document.createElement('img');img.src=photo.url;img.alt='';head.appendChild(img);}
  else{const cv=document.createElement('canvas');cv.width=128;cv.height=128;
   styleArt(cv.getContext('2d'),0,0,128,128,p.seed,st.style);head.appendChild(cv);}
  const meta=document.createElement('div');
  const ttl=document.createElement('div');ttl.className='sp-title';
  ttl.textContent=t().storyPage(i+1,st.pages.length)+(p.chapter?' · '+p.chapter:'');
  const sub=document.createElement('div');sub.className='sp-meta';
  sub.textContent=(p.date?p.date+' · ':'')+pageDuration(p).toFixed(1)+'s · '+
   (p.audio?t().recDone(p.audio.duration.toFixed(1)):t().recNone);
  meta.append(ttl,sub);head.appendChild(meta);
  li.appendChild(head);
  const titleIn=document.createElement('input');titleIn.type='text';titleIn.maxLength=40;
  titleIn.placeholder=t().pageTitlePh;titleIn.value=p.title||'';
  titleIn.setAttribute('aria-label',t().pageTitlePh);
  titleIn.oninput=()=>{p.title=titleIn.value;saveStory();renderStoryPreview();};
  li.appendChild(titleIn);
  const textIn=document.createElement('textarea');textIn.rows=3;textIn.maxLength=600;
  textIn.placeholder=t().pageTextPh;textIn.value=p.text||'';
  textIn.setAttribute('aria-label',t().pageTextPh);
  textIn.oninput=()=>{p.text=textIn.value;saveStory();renderStoryPreview();};
  li.appendChild(textIn);
  const row=document.createElement('div');row.className='sp-row';
  const mk=(label,fn,cls)=>{const b=document.createElement('button');b.type='button';
   b.className='btn '+(cls||'secondary');b.textContent=label;b.onclick=fn;return b;};
  const recBtn=mk(recState&&recState.page===p?t().recStop:t().recStart,
   ()=>toggleRecord(p,recBtn),'primary');
  row.appendChild(recBtn);
  if(p.audio){
   row.appendChild(mk(t().recPlay,()=>playPageAudio(p)));
   row.appendChild(mk(t().recDelete,()=>{p.audio=null;renderStoryPages();renderStoryPreview();},'danger-ghost'));
  }
  row.appendChild(mk(t().ttsPreview,()=>speakText(p.text)));
  const upIn=document.createElement('input');upIn.type='file';upIn.accept='audio/*';upIn.hidden=true;
  upIn.onchange=async()=>{const f=upIn.files[0];if(!f)return;
   try{await setPageAudio(p,f);storyStatus(t().recDone(p.audio.duration.toFixed(1)));}
   catch(e){storyStatus(t().recFail,true);}
   renderStoryPages();renderStoryPreview();};
  row.appendChild(mk('⬆',()=>upIn.click()));
  row.appendChild(upIn);
  li.appendChild(row);
  const row2=document.createElement('div');row2.className='sp-row adv-only';
  const photoSel=document.createElement('select');
  photoSel.setAttribute('aria-label',t().pagePhoto);
  const optStyle=document.createElement('option');optStyle.value='-1';
  optStyle.textContent=t().styleGraphic;photoSel.appendChild(optStyle);
  S.photos.forEach((ph,pi)=>{const o=document.createElement('option');
   o.value=pi;o.textContent=ph.name||('#'+(pi+1));photoSel.appendChild(o);});
  photoSel.value=String(p.photoIndex);
  photoSel.onchange=()=>{p.photoIndex=+photoSel.value;saveStory();renderStoryPages();renderStoryPreview();};
  const durIn=document.createElement('input');durIn.type='number';
  durIn.min='0';durIn.max='60';durIn.step='0.5';durIn.value=p.dur||0;
  durIn.setAttribute('aria-label',t().pageDur);durIn.title=t().pageDur;
  durIn.onchange=()=>{p.dur=clamp(+durIn.value||0,0,60);saveStory();
   buildStoryEpisodeSelect();renderStoryPages();renderStoryPreview();};
  row2.append(photoSel,durIn,
   mk('↑',()=>{if(i>0){[st.pages[i-1],st.pages[i]]=[st.pages[i],st.pages[i-1]];
     saveStory();renderStoryPages();renderStoryPreview();}}),
   mk('↓',()=>{if(i<st.pages.length-1){[st.pages[i+1],st.pages[i]]=[st.pages[i],st.pages[i+1]];
     saveStory();renderStoryPages();renderStoryPreview();}}),
   mk('✕',()=>{st.pages.splice(i,1);saveStory();buildStoryEpisodeSelect();
     renderStoryPages();renderStoryPreview();},'danger-ghost'));
  li.appendChild(row2);
  li.addEventListener('click',e=>{
   if(e.target.closest('button,input,textarea,select'))return;
   st.pageIdx=i+1;st.playT=storySegments().segs[i+1]?.start||0;
   renderStoryPages();renderStoryPreview();
  });
  list.appendChild(li);
 });
}
function renderStoryPreview(){
 const c=$('#storyCanvas');if(!c)return;
 const[W,H]=RATIOS[S.ratio];
 const scale=540/W;
 c.width=Math.round(W*scale);c.height=Math.round(H*scale);
 $('#storyWrap').style.maxWidth=S.ratio==='16:9'?'640px':'430px';
 const{segs,total}=storySegments();
 const st=S.story;
 if(!st.playing){
  const seg=segs[clamp(st.pageIdx,0,segs.length-1)];
  st.playT=seg?seg.start+.01:0;
 }
 renderStoryFrame(c.getContext('2d'),c.width,c.height,st.playT||0);
 const idx=segs.findIndex(s=>(st.playT||0)<s.start+s.dur);
 const cur=idx<0?segs.length-1:idx;
 $('#storyPageLabel').textContent=segs[cur]?.kind==='cover'?t().storyCover:
  segs[cur]?.kind==='end'?t().storyEnd:t().storyPage(cur,segs.length-2);
 c.setAttribute('aria-label',t().storyTitle);
}
let storyPreviewTimers=[];
function stopStoryPreview(){
 const st=S.story;st.playing=false;
 $('#storyPlayBtn').textContent='▶';
 storyPreviewTimers.forEach(clearTimeout);storyPreviewTimers=[];
 if('speechSynthesis' in window)speechSynthesis.cancel();
}
function playStoryPreview(){
 const st=S.story;
 if(!st.pages.length){storyStatus(t().storyNeedPages,true);return;}
 if(st.playing){stopStoryPreview();renderStoryPreview();return;}
 st.playing=true;st.playT=0;st.playStartMs=performance.now();
 $('#storyPlayBtn').textContent='⏸';
 const{segs}=storySegments();
 segs.forEach(seg=>{
  if(seg.kind!=='page')return;
  storyPreviewTimers.push(setTimeout(()=>{
   if(!st.playing)return;
   if(seg.page.audio)playPageAudio(seg.page);
   else speakText(seg.page.text);
  },(seg.start+.35)*1000));
 });
}
function buildStoryUI(){
 buildStoryChips();syncStoryVisibility();buildStoryEpisodeSelect();
 renderStoryPages();renderStoryPreview();
 const st=S.story;
 $('#scriptInput').value=st.script;$('#charactersInput').value=st.characters;
 $('#byokKeyInput').value=st.byokKey;$('#byokConfirmCheck').checked=st.byokConfirm;
 $('#flipSoundCheck').checked=st.flipSound;$('#ttsLangSelect').value=st.ttsLang;
}

/* ================= UI: i18n & controls ================= */
function applyI18n(){
 document.documentElement.lang=S.lang==='en'?'en':(S.lang==='zh-Hans'?'zh-Hans':'zh-Hant-HK');
 $$('[data-i18n]').forEach(el=>{const v=t()[el.dataset.i18n];if(typeof v==='string')el.textContent=v;});
 $('#langSelect').value=S.lang;
 $('#modeBtn').textContent=S.mode==='advanced'?t().advancedMode:t().generalMode;
 $('#modeBtn').setAttribute('aria-pressed',S.mode==='advanced');
 document.body.classList.toggle('advanced',S.mode==='advanced');
 document.body.classList.toggle('large-text',S.largeText);
 document.body.classList.toggle('high-contrast',S.contrast);
 const ms=$('#monthSelect');ms.innerHTML='';
 t().months.forEach((m,i)=>{const o=document.createElement('option');o.value=i;o.textContent=m;ms.appendChild(o);});
 ms.value=S.month;
 buildLayoutChips();buildLayoutCards();renderPhotoList();updateCounts();updateProbe();syncInputs();buildPosterUI();buildStoryUI();
}
function syncInputs(){
 $('#titleInput').value=S.title;$('#subtitleInput').value=S.subtitle;
 $('#endTextInput').value=S.endText;$('#bigTextInput').value=S.bigText;
 $('#yearInput').value=S.year;$('#monthSelect').value=S.month;
 $('#perSecRange').value=S.perSec;$('#perSecOut').textContent=S.perSec.toFixed(1)+'s';
 $('#transRange').value=S.trans;$('#transOut').textContent=S.trans.toFixed(1)+'×';
 $('#titleCardCheck').checked=S.titleCard;$('#endCardCheck').checked=S.endCard;
 $('#safeZoneCheck').checked=S.safeZone;
 $('#largeTextCheck').checked=S.largeText;$('#contrastCheck').checked=S.contrast;
 $('#reduceMotionCheck').checked=S.reduceMotion;$('#draftCheck').checked=S.draft;
 $$('#ratioChips .chip').forEach(c=>c.setAttribute('aria-checked',c.dataset.ratio===S.ratio));
 $$('[data-fit]').forEach(c=>c.setAttribute('aria-checked',c.dataset.fit===S.fit));
 $$('.swatch').forEach(c=>c.setAttribute('aria-checked',c.dataset.theme===S.theme));
 $('#posterTitleInput').value=S.title;$('#posterSubtitleInput').value=S.subtitle;
 $('#posterYearInput').value=S.year;
 $('#occNamesInput').value=S.occNames;$('#occDateInput').value=S.occDate;
 $('#blessingInput').value=S.blessing;
 $('#posterMarginRange').value=S.posterMargin;
 $('#posterMarginOut').textContent=S.posterMargin+'%';
 $('#posterBorderCheck').checked=S.posterBorder;
 $('#posterDatesCheck').checked=S.posterDates;
 $$('#storyRatioChips .chip').forEach(c=>c.setAttribute('aria-checked',c.dataset.storyRatio===S.ratio));
 $('#layoutHint').textContent=t().layoutHints[S.layout];
 setCanvasSize();
}
function setCanvasSize(){
 const [W,H]=RATIOS[S.ratio];
 const c=$('#previewCanvas');
 const scale=540/W;
 c.width=Math.round(W*scale);c.height=Math.round(H*scale);
 $('#canvasWrap').style.maxWidth=S.ratio==='16:9'?'640px':'430px';
}
function buildLayoutChips(){
 const wrap=$('#layoutChips');wrap.innerHTML='';
 LAYOUTS.forEach(id=>{
  const b=document.createElement('button');b.type='button';b.className='chip';
  b.setAttribute('role','radio');b.setAttribute('aria-checked',S.layout===id);
  b.textContent=t().layoutNames[id];
  b.onclick=()=>setLayout(id);
  wrap.appendChild(b);
 });
}
function buildLayoutCards(){
 const wrap=$('#layoutCards');wrap.innerHTML='';
 LAYOUTS.forEach(id=>{
  const b=document.createElement('button');b.type='button';b.className='layout-card';
  b.setAttribute('role','radio');b.setAttribute('aria-checked',S.layout===id);
  const cv=document.createElement('canvas');cv.width=270;cv.height=360;
  cv.setAttribute('aria-hidden','true');
  const name=document.createElement('span');name.className='lc-name';name.textContent=t().layoutNames[id];
  const hint=document.createElement('span');hint.className='lc-hint';hint.textContent=t().layoutHints[id];
  b.append(cv,name,hint);
  b.onclick=()=>{setLayout(id);switchTab('preview');};
  wrap.appendChild(b);
  // thumbnail: render this layout at mid-progress (temporarily)
  const keep=S.layout;S.layout=id;
  const x=cv.getContext('2d');
  const md=mainDuration();
  renderFrame(x,270,360,(S.titleCard?CARD_SEC:0)+md*.55);
  S.layout=keep;
 });
}
function setLayout(id){
 S.layout=id;mosaicKey='';saveSettings();
 buildLayoutChips();
 $$('#layoutCards .layout-card').forEach((c,i)=>c.setAttribute('aria-checked',LAYOUTS[i]===id));
 $('#layoutHint').textContent=t().layoutHints[id];
}
function switchTab(id){
 LAYOUTS; // no-op keep
 ['preview','photos','layout','poster','story','export'].forEach(k=>{
  $('#tab-'+k).hidden=k!==id;
  const nav=$('#nav-'+k);nav.classList.toggle('active',k===id);
  if(k===id)nav.setAttribute('aria-current','page');else nav.removeAttribute('aria-current');
 });
 if(id==='layout')buildLayoutCards();
 if(id==='poster'){syncInputs();buildPosterCards();renderPosterPreview();}
 if(id==='story'){buildStoryUI();}
 if(id==='export')updateProbe();
 window.scrollTo({top:0,behavior:S.reduceMotion?'auto':'smooth'});
}
function updateCounts(){
 const n=S.photos.length;
 $('#photoCountHint').textContent=n?t().photoCount(n):t().noPhotos;
 const badge=$('#navPhotoBadge');badge.hidden=!n;badge.textContent=n;
 $('#emptyOverlay').hidden=n>0;
 ['#exportPosterPngBtn','#exportPosterPdfBtn','#sharePosterBtn','#bothBtn']
  .forEach(id=>{const b=$(id);if(b)b.disabled=!n;});
}

/* ================= photo list UI ================= */
function renderPhotoList(){
 const list=$('#photoList');list.innerHTML='';
 S.photos.forEach((ph,i)=>{
  const li=document.createElement('li');li.className='photo-item';li.draggable=true;li.dataset.id=ph.id;
  const img=document.createElement('img');img.src=ph.url;img.alt=ph.name||'';
  const meta=document.createElement('div');meta.className='photo-meta';
  const nm=document.createElement('div');nm.className='pname';
  nm.textContent=(S.coverId===ph.id?'★ ':'')+(ph.name||('#'+(i+1)));
  const dt=document.createElement('div');dt.className='pdate';dt.textContent=ph.date||'';
  meta.append(nm,dt);
  const adv=document.createElement('div');adv.className='adv-only';
  const dateIn=document.createElement('input');dateIn.type='date';dateIn.value=ph.date||'';
  dateIn.setAttribute('aria-label',t().dateLabel);
  dateIn.onchange=()=>{pushHistory();ph.date=dateIn.value;dt.textContent=ph.date;saveDraftSoon();};
  const capIn=document.createElement('input');capIn.type='text';capIn.maxLength=40;
  capIn.placeholder=t().captionPh;capIn.value=ph.caption||'';
  capIn.setAttribute('aria-label',t().captionPh);
  capIn.onchange=()=>{pushHistory();ph.caption=capIn.value;saveDraftSoon();};
  adv.append(dateIn,capIn);meta.appendChild(adv);
  const acts=document.createElement('div');acts.className='photo-actions';
  const mk=(label,title,fn,cls)=>{const b=document.createElement('button');b.type='button';
   b.className='icon-btn '+(cls||'');b.textContent=label;b.title=title;b.setAttribute('aria-label',title);
   b.onclick=fn;return b;};
  acts.append(
   mk(S.coverId===ph.id?'★':'☆',t().setCover,()=>{S.coverId=ph.id;renderPhotoList();toast(t().coverSet);saveDraftSoon();}),
   mk('↑',t().moveUp,()=>movePhoto(i,-1)),
   mk('↓',t().moveDown,()=>movePhoto(i,1)),
   mk('✕',t().del,()=>{pushHistory();S.photos.splice(i,1);
     if(S.coverId===ph.id)S.coverId=S.photos[0]?.id||null;
     afterPhotosChange(t().deleted);},'danger'),
  );
  li.append(img,meta,acts);
  li.addEventListener('dragstart',e=>{li.classList.add('dragging');e.dataTransfer.setData('text/plain',String(ph.id));});
  li.addEventListener('dragend',()=>li.classList.remove('dragging'));
  li.addEventListener('dragover',e=>e.preventDefault());
  li.addEventListener('drop',e=>{e.preventDefault();
   const fromId=+e.dataTransfer.getData('text/plain');
   const from=S.photos.findIndex(p=>p.id===fromId);
   if(from<0||from===i)return;
   pushHistory();const [moved]=S.photos.splice(from,1);S.photos.splice(i,0,moved);
   afterPhotosChange('');});
  list.appendChild(li);
 });
 updateUndoBtns();
}
function movePhoto(i,dir){
 const j=i+dir;if(j<0||j>=S.photos.length)return;
 pushHistory();[S.photos[i],S.photos[j]]=[S.photos[j],S.photos[i]];
 afterPhotosChange('');
}
function afterPhotosChange(msg,isError){
 mosaicKey='';
 renderPhotoList();updateCounts();updateProbe();saveDraftSoon();
 renderPosterPreview();
 if(!$('#tab-poster').hidden)buildPosterCards();
 renderStoryPages();renderStoryPreview();
 if(msg){const st=$('#photoStatus');st.textContent=msg;st.classList.toggle('error',!!isError);toast(msg);}
}

/* ================= one-tap auto recap ================= */
function autoRecap(){
 if(!S.photos.length){toast(t().autoNeedPhotos);switchTab('photos');return;}
 pushHistory();
 S.photos.sort((a,b)=>(a.date||'').localeCompare(b.date||''));
 const n=S.photos.length;
 S.layout=n>=14?'calendar':n>=9?'mosaic':n>=6?'floating':n>=4?'diary':'flip';
 // cover: first photo of the most common month, else first
 S.coverId=S.photos[0].id;
 const dates=S.photos.map(p=>p.date).filter(Boolean);
 if(dates.length){
  const months={};dates.forEach(d=>{const k=d.slice(0,7);months[k]=(months[k]||0)+1;});
  const best=Object.entries(months).sort((a,b)=>b[1]-a[1])[0][0];
  const [y,m]=best.split('-').map(Number);
  S.year=y;S.month=m-1;
  S.title=`${y} ${t().months[m-1]}${S.lang==='en'?' Recap':t().recapWord}`;
 }
 S.perSec=n>20?0.8:n>12?1.0:1.2;
 saveSettings();applyI18n();afterPhotosChange(t().autoDone);
 S.playT=0;S.playing=!S.reduceMotion;updatePlayBtn();
 switchTab('preview');
}

/* ================= export capability probe ================= */
function pickMime(){
 if(typeof MediaRecorder==='undefined')return null;
 const candidates=[
  'video/mp4;codecs="avc1.42E01E,mp4a.40.2"','video/mp4;codecs=avc1','video/mp4',
  'video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
 for(const m of candidates){try{if(MediaRecorder.isTypeSupported(m))return m;}catch(e){}}
 return '';
}
function mimeInfo(mime){
 if(mime===null)return null;
 const isMp4=mime.includes('mp4');
 return {mime,ext:isMp4?'mp4':'webm',label:isMp4?'MP4':'WebM'};
}
function updateProbe(){
 const ul=$('#probeList');if(!ul)return;ul.innerHTML='';
 const [W,H]=RATIOS[S.ratio],dur=totalDuration();
 const info=mimeInfo(pickMime());
 const add=s=>{const li=document.createElement('li');li.textContent=s;ul.appendChild(li);};
 if(!info){add(t().probeNoRec);}
 else{
  add(t().probeFormat(info.label+(info.ext==='webm'?'（呢部裝置唔支援直接錄 MP4）':'')));
  add(t().probeRes(`${W}×${H}`));
  add(t().probeDur(dur.toFixed(1)));
  const mb=(dur*(info.ext==='mp4'?1.1:0.9)).toFixed(1);
  add(t().probeSize(t().estMB(mb)));
 }
 if(S.music){
  const md=S.music.duration;
  add(md>=dur?t().probeMusicOk(md.toFixed(0)):t().probeMusicShort(md.toFixed(0),dur.toFixed(0)));
 }else add(t().probeMusicNone);
 $('#exportVideoBtn').disabled=!info||!S.photos.length;
}

/* ================= export video / cover / share ================= */
let lastExport=null; // {blob,ext,label}
function downloadBlob(blob,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;
 document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}
function fmtSize(bytes){
 return bytes>1048576?(bytes/1048576).toFixed(1)+' MB':Math.round(bytes/1024)+' KB';
}
async function exportCover(){
 if(!S.photos.length){toast(t().autoNeedPhotos);return;}
 const [W,H]=RATIOS[S.ratio];
 const c=document.createElement('canvas');c.width=W;c.height=H;
 const at=S.titleCard?CARD_SEC*.8:mainDuration()*.4;
 renderFrame(c.getContext('2d'),W,H,at);
 const blob=await new Promise(r=>c.toBlob(r,'image/png'));
 downloadBlob(blob,`recapfilm-cover-${S.year}.png`);
 toast(t().coverDone);
}
let cancelExportFlag=false;
async function exportVideo(){
 if(S.exporting||!S.photos.length)return;
 const info=mimeInfo(pickMime());
 const status=$('#exportStatus');status.classList.remove('error');
 if(!info){status.textContent=t().probeNoRec;status.classList.add('error');return;}
 S.exporting=true;cancelExportFlag=false;
 $('#exportVideoBtn').disabled=true;
 $('#exportProgressWrap').hidden=false;$('#exportResult').hidden=true;
 const [W,H]=RATIOS[S.ratio],dur=totalDuration();
 const c=document.createElement('canvas');c.width=W;c.height=H;
 const x=c.getContext('2d');
 let stream;
 try{stream=c.captureStream(30);}
 catch(e){finishExportFail();return;}
 let audioCtx=null,audioSrc=null;
 if(S.music){
  try{
   audioCtx=new (window.AudioContext||window.webkitAudioContext)();
   const dest=audioCtx.createMediaStreamDestination();
   audioSrc=audioCtx.createBufferSource();audioSrc.buffer=S.music.buffer;audioSrc.loop=true;
   const gain=audioCtx.createGain();
   const vol=(+$('#musicVolRange').value)/100;
   const nowT=audioCtx.currentTime;
   if($('#musicFadeCheck').checked){
    gain.gain.setValueAtTime(0,nowT);
    gain.gain.linearRampToValueAtTime(vol,nowT+0.8);
    gain.gain.setValueAtTime(vol,nowT+Math.max(0.8,dur-1.2));
    gain.gain.linearRampToValueAtTime(0,nowT+dur);
   }else gain.gain.value=vol;
   audioSrc.connect(gain).connect(dest);
   dest.stream.getAudioTracks().forEach(tr=>stream.addTrack(tr));
  }catch(e){audioCtx=null;}
 }
 let rec;
 try{rec=new MediaRecorder(stream,{mimeType:info.mime||undefined,videoBitsPerSecond:8000000});}
 catch(e){try{rec=new MediaRecorder(stream);}catch(e2){finishExportFail();return;}}
 const chunks=[];
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
 const done=new Promise(res=>rec.onstop=res);
 rec.start(250);
 if(audioSrc)try{audioSrc.start();}catch(e){}
 const t0=performance.now();
 await new Promise(res=>{
  const step=()=>{
   const elapsed=(performance.now()-t0)/1000;
   if(cancelExportFlag||elapsed>=dur){res();return;}
   renderFrame(x,W,H,elapsed);
   const pct=Math.min(100,Math.round(elapsed/dur*100));
   $('#exportProgressFill').style.width=pct+'%';
   $('#exportProgressBar').setAttribute('aria-valuenow',pct);
   $('#exportProgressText').textContent=t().exporting(pct);
   requestAnimationFrame(step);
  };
  step();
 });
 renderFrame(x,W,H,dur-0.01);
 try{rec.stop();}catch(e){}
 if(audioSrc)try{audioSrc.stop();}catch(e){}
 if(audioCtx)try{await audioCtx.close();}catch(e){}
 await done;
 S.exporting=false;$('#exportVideoBtn').disabled=false;
 $('#exportProgressWrap').hidden=true;
 if(cancelExportFlag){status.textContent=t().exportCancelled;return;}
 const blob=new Blob(chunks,{type:info.mime||('video/'+info.ext)});
 if(!blob.size){finishExportFail();return;}
 lastExport={blob,ext:info.ext,label:info.label};
 const url=URL.createObjectURL(blob);
 const v=$('#resultVideo');v.src=url;
 const dl=$('#downloadLink');dl.href=url;dl.download=`recapfilm-${S.year}.${info.ext}`;
 $('#resultInfo').textContent=t().exportDone(info.label,fmtSize(blob.size))+` · ${W}×${H} · ${dur.toFixed(1)}s`;
 $('#exportResult').hidden=false;
 status.textContent=t().exportDone(info.label,fmtSize(blob.size));
 updateProbe();
}
function finishExportFail(){
 S.exporting=false;$('#exportVideoBtn').disabled=false;
 $('#exportProgressWrap').hidden=true;
 const status=$('#exportStatus');status.textContent=t().exportFail;status.classList.add('error');
}
async function shareExport(){
 if(!lastExport)return;
 const file=new File([lastExport.blob],`recapfilm-${S.year}.${lastExport.ext}`,{type:lastExport.blob.type});
 if(navigator.canShare&&navigator.canShare({files:[file]})){
  try{await navigator.share({files:[file],title:S.title});return;}
  catch(e){if(e.name==='AbortError')return;}
 }
 downloadBlob(lastExport.blob,file.name);
 toast(t().shareFail);
}

/* ================= draft autosave (IndexedDB, opt-in) ================= */
function idb(){
 return new Promise((res,rej)=>{
  const req=indexedDB.open('recapfilm',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('draft');
  req.onsuccess=()=>res(req.result);req.onerror=()=>rej(req.error);
 });
}
let draftTimer=null;
function saveDraftSoon(){
 if(!S.draft)return;
 clearTimeout(draftTimer);
 draftTimer=setTimeout(saveDraft,800);
}
async function saveDraft(){
 if(!S.draft)return;
 try{
  const db=await idb();
  const data={photos:S.photos.map(p=>({blob:p.blob,name:p.name,date:p.date,caption:p.caption,demo:!!p.demo})),
   coverIndex:Math.max(0,S.photos.findIndex(p=>p.id===S.coverId))};
  await new Promise((res,rej)=>{const tx=db.transaction('draft','readwrite');
   tx.objectStore('draft').put(data,'current');tx.oncomplete=res;tx.onerror=()=>rej(tx.error);});
 }catch(e){}
}
async function loadDraft(){
 try{
  const db=await idb();
  const data=await new Promise((res,rej)=>{const rq=db.transaction('draft').objectStore('draft').get('current');
   rq.onsuccess=()=>res(rq.result);rq.onerror=()=>rej(rq.error);});
  if(!data||!data.photos?.length)return false;
  S.photos=[];
  for(const p of data.photos){
   const img=await createImageBitmap(p.blob);
   S.photos.push({id:uid++,img,blob:p.blob,url:URL.createObjectURL(p.blob),
    name:p.name,date:p.date,caption:p.caption,demo:p.demo});
  }
  S.coverId=S.photos[data.coverIndex||0]?.id||S.photos[0].id;
  afterPhotosChange(t().draftLoaded(S.photos.length));
  return true;
 }catch(e){return false;}
}
async function clearDraft(){
 try{const db=await idb();
  await new Promise(res=>{const tx=db.transaction('draft','readwrite');
   tx.objectStore('draft').delete('current');tx.oncomplete=res;tx.onerror=res;});
 }catch(e){}
}

/* ================= preview loop ================= */
function updatePlayBtn(){
 $('#playBtn').textContent=S.playing?'⏸':'▶';
 $('#playBtn').setAttribute('aria-label',S.playing?t().pause:t().play);
}
let lastTs=0;
function loop(ts){
 requestAnimationFrame(loop);
 const dt=Math.min(.1,(ts-lastTs)/1000||0);lastTs=ts;
 const total=totalDuration();
 if(S.playing&&S.photos.length&&!S.exporting){
  S.playT+=dt;if(S.playT>=total)S.playT=0;
 }
 const c=$('#previewCanvas'),x=c.getContext('2d');
 renderFrame(x,c.width,c.height,S.playT);
 if(S.story.playing&&!$('#tab-story').hidden){
  S.story.playT=(performance.now()-S.story.playStartMs)/1000;
  if(S.story.playT>=storySegments().total){stopStoryPreview();}
  renderStoryPreview();
 }
 if(S.safeZone)drawSafeZone(x,c.width,c.height);
 const scrub=$('#scrub');
 if(document.activeElement!==scrub)scrub.value=Math.round(S.playT/total*1000);
 $('#timeLabel').textContent=`${S.playT.toFixed(1)} / ${total.toFixed(1)}s`;
}

/* ================= events & init ================= */
function bind(){
 $$('.nav-btn').forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));
 $('#goPhotosBtn').onclick=()=>switchTab('photos');
 $('#goPosterBtn').onclick=()=>switchTab('poster');
 $('#goExportBtn').onclick=()=>switchTab('export');
 $('#autoBtn').onclick=autoRecap;
 $('#langSelect').onchange=e=>{S.lang=e.target.value;saveSettings();applyI18n();};
 $('#modeBtn').onclick=()=>{S.mode=S.mode==='advanced'?'general':'advanced';saveSettings();applyI18n();};
 const bindText=(id,key,after)=>{$(id).addEventListener('input',e=>{S[key]=e.target.value;saveSettings();if(after)after();});};
 bindText('#titleInput','title',()=>{$('#posterTitleInput').value=S.title;});
 bindText('#subtitleInput','subtitle',()=>{$('#posterSubtitleInput').value=S.subtitle;renderPosterPreview();});
 bindText('#endTextInput','endText');bindText('#bigTextInput','bigText',renderPosterPreview);
 bindText('#posterTitleInput','title',()=>{$('#titleInput').value=S.title;renderPosterPreview();});
 bindText('#posterSubtitleInput','subtitle',()=>{$('#subtitleInput').value=S.subtitle;renderPosterPreview();});
 bindText('#occNamesInput','occNames',renderPosterPreview);
 bindText('#blessingInput','blessing',renderPosterPreview);
 $('#occDateInput').onchange=e=>{S.occDate=e.target.value;saveSettings();renderPosterPreview();};
 $('#posterYearInput').onchange=e=>{S.year=clamp(+e.target.value||now.getFullYear(),1900,2100);
  saveSettings();syncInputs();renderPosterPreview();};
 $('#posterMarginRange').oninput=e=>{S.posterMargin=+e.target.value;
  $('#posterMarginOut').textContent=S.posterMargin+'%';saveSettings();renderPosterPreview();};
 $('#posterBorderCheck').onchange=e=>{S.posterBorder=e.target.checked;saveSettings();renderPosterPreview();};
 $('#posterDatesCheck').onchange=e=>{S.posterDates=e.target.checked;saveSettings();renderPosterPreview();};
 $('#posterGoPhotosBtn').onclick=()=>switchTab('photos');
 $('#posterAutoBtn').onclick=posterAuto;
 $('#exportPosterPngBtn').onclick=exportPosterPng;
 $('#exportPosterPdfBtn').onclick=exportPosterPdf;
 $('#sharePosterBtn').onclick=sharePoster;
 $('#bothBtn').onclick=exportBoth;
 $('#yearInput').onchange=e=>{S.year=clamp(+e.target.value||now.getFullYear(),1900,2100);saveSettings();updateProbe();};
 $('#monthSelect').onchange=e=>{S.month=+e.target.value;saveSettings();};
 $('#perSecRange').oninput=e=>{S.perSec=+e.target.value;$('#perSecOut').textContent=S.perSec.toFixed(1)+'s';saveSettings();updateProbe();};
 $('#transRange').oninput=e=>{S.trans=+e.target.value;$('#transOut').textContent=S.trans.toFixed(1)+'×';saveSettings();};
 $$('#ratioChips .chip').forEach(c=>c.onclick=()=>{S.ratio=c.dataset.ratio;saveSettings();syncInputs();updateProbe();});
 $$('[data-fit]').forEach(c=>c.onclick=()=>{S.fit=c.dataset.fit;saveSettings();syncInputs();renderPosterPreview();});
 ['#themeSwatches','#posterThemeSwatches'].forEach(sel=>{
  const sw=$(sel);if(!sw)return;
  THEMES.forEach(th=>{
   const b=document.createElement('button');b.type='button';b.className='swatch';
   b.dataset.theme=th.id;b.setAttribute('role','radio');
   b.setAttribute('aria-label',th.id);
   b.style.background=`linear-gradient(135deg,${th.bg2},${th.bg1} 60%,${th.accent})`;
   b.onclick=()=>{S.theme=th.id;saveSettings();syncInputs();renderPosterPreview();};
   sw.appendChild(b);
  });
 });
 $('#titleCardCheck').onchange=e=>{S.titleCard=e.target.checked;saveSettings();updateProbe();};
 $('#endCardCheck').onchange=e=>{S.endCard=e.target.checked;saveSettings();updateProbe();};
 $('#safeZoneCheck').onchange=e=>{S.safeZone=e.target.checked;};
 $('#playBtn').onclick=()=>{S.playing=!S.playing;updatePlayBtn();};
 $('#scrub').addEventListener('input',e=>{S.playT=e.target.value/1000*totalDuration();});
 // photos
 const dz=$('#dropZone'),pi=$('#photoInput');
 dz.onclick=()=>pi.click();
 dz.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pi.click();}};
 pi.onchange=()=>{addFiles(pi.files);pi.value='';};
 ['dragenter','dragover'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add('drag');}));
 ['dragleave','drop'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove('drag');}));
 dz.addEventListener('drop',e=>addFiles(e.dataTransfer.files));
 document.addEventListener('dragover',e=>e.preventDefault());
 document.addEventListener('drop',e=>e.preventDefault());
 $('#demoBtn').onclick=loadDemo;
 $('#sortDateBtn').onclick=()=>{pushHistory();
  S.photos.sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  afterPhotosChange(t().sortedDone);};
 $('#clearPhotosBtn').onclick=()=>{pushHistory();S.photos=[];S.coverId=null;afterPhotosChange(t().cleared);};
 $('#undoBtn').onclick=()=>{if(!histStack.length)return;redoStack.push(snapshot());applySnap(histStack.pop());updateUndoBtns();};
 $('#redoBtn').onclick=()=>{if(!redoStack.length)return;histStack.push(snapshot());applySnap(redoStack.pop());updateUndoBtns();};
 // music
 const mi=$('#musicInput');
 $('#musicBtn').onclick=()=>mi.click();
 mi.onchange=async()=>{
  const f=mi.files[0];mi.value='';if(!f)return;
  try{
   const ctx=new (window.AudioContext||window.webkitAudioContext)();
   const buffer=await ctx.decodeAudioData(await f.arrayBuffer());
   S.music={name:f.name,buffer,duration:buffer.duration};
   await ctx.close();
   $('#musicStatus').textContent=t().musicLoaded(f.name,buffer.duration.toFixed(0));
   $('#musicClearBtn').hidden=false;
  }catch(e){$('#musicStatus').textContent=t().musicFail;}
  updateProbe();
 };
 $('#musicClearBtn').onclick=()=>{S.music=null;$('#musicStatus').textContent='';
  $('#musicClearBtn').hidden=true;updateProbe();};
 $('#musicVolRange').oninput=e=>{$('#musicVolOut').textContent=e.target.value+'%';};
 $('#musicVolOut').textContent=$('#musicVolRange').value+'%';
 // export
 $('#exportVideoBtn').onclick=exportVideo;
 $('#exportCoverBtn').onclick=exportCover;
 $('#cancelExportBtn').onclick=()=>{cancelExportFlag=true;};
 $('#shareBtn').onclick=shareExport;
 // storybook
 $('#storyDraftBtn').onclick=storyDraft;
 $('#scriptInput').addEventListener('input',e=>{S.story.script=e.target.value;saveStory();});
 $('#charactersInput').addEventListener('input',e=>{S.story.characters=e.target.value;saveStory();});
 $('#scriptUploadBtn').onclick=()=>$('#scriptFileInput').click();
 $('#scriptFileInput').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  S.story.script=await f.text();$('#scriptInput').value=S.story.script;saveStory();
 };
 $('#scriptSampleBtn').onclick=()=>{
  S.story.script=t().sampleStory;S.title=t().sampleStoryTitle;
  $('#scriptInput').value=S.story.script;syncInputs();saveStory();storyDraft();
 };
 $('#episodeSelect').onchange=e=>{S.story.episodeMins=+e.target.value;saveStory();
  buildStoryEpisodeSelect();renderStoryPreview();};
 $('#audienceSelect').onchange=e=>{S.story.audience=e.target.value;saveStory();renderStoryPreview();};
 $('#ttsLangSelect').onchange=e=>{S.story.ttsLang=e.target.value;saveStory();};
 $('#storyEpisodeSelect').onchange=e=>{S.story.episode=+e.target.value;
  S.story.pageIdx=0;renderStoryPreview();};
 $('#flipSoundCheck').onchange=e=>{S.story.flipSound=e.target.checked;saveStory();};
 $('#byokKeyInput').addEventListener('input',e=>{S.story.byokKey=e.target.value;
  try{localStorage.setItem('recapfilm-byok',S.story.byokKey);}catch(err){}});
 $('#byokConfirmCheck').onchange=e=>{S.story.byokConfirm=e.target.checked;saveStory();};
 $$('#storyRatioChips .chip').forEach(c=>c.onclick=()=>{S.ratio=c.dataset.storyRatio;
  saveSettings();syncInputs();renderStoryPreview();});
 $('#wholeAudioBtn').onclick=()=>$('#wholeAudioInput').click();
 $('#wholeAudioInput').onchange=e=>{const f=e.target.files[0];e.target.value='';
  if(f)wholeAudioSplit(f);};
 $('#storyPrevBtn').onclick=()=>{stopStoryPreview();
  S.story.pageIdx=Math.max(0,S.story.pageIdx-1);renderStoryPages();renderStoryPreview();};
 $('#storyNextBtn').onclick=()=>{stopStoryPreview();
  S.story.pageIdx=Math.min(storySegments().segs.length-1,S.story.pageIdx+1);
  renderStoryPages();renderStoryPreview();};
 $('#storyPlayBtn').onclick=playStoryPreview;
 $('#exportStoryVideoBtn').onclick=exportStoryVideo;
 $('#exportStoryPdfBtn').onclick=exportStoryPdf;
 $('#exportSrtBtn').onclick=exportSrt;
 $('#exportScriptBtn').onclick=exportNarrationScript;
 $('#exportStoryCoverBtn').onclick=exportStoryCover;
 $('#cancelStoryBtn').onclick=()=>{storyCancelFlag=true;};
 $('#shareStoryBtn').onclick=shareStory;
 // a11y + data
 $('#largeTextCheck').onchange=e=>{S.largeText=e.target.checked;saveSettings();applyI18n();};
 $('#contrastCheck').onchange=e=>{S.contrast=e.target.checked;saveSettings();applyI18n();};
 $('#reduceMotionCheck').onchange=e=>{S.reduceMotion=e.target.checked;saveSettings();
  if(S.reduceMotion){S.playing=false;updatePlayBtn();}};
 $('#draftCheck').onchange=async e=>{S.draft=e.target.checked;saveSettings();
  if(S.draft){await saveDraft();toast(t().draftSaved);}else await clearDraft();};
 $('#clearDataBtn').onclick=async()=>{
  try{localStorage.removeItem('recapfilm-settings');localStorage.removeItem('recapfilm-story');localStorage.removeItem('recapfilm-byok');}catch(e){}
  await clearDraft();
  S.photos=[];S.coverId=null;S.music=null;histStack=[];redoStack=[];
  afterPhotosChange(t().dataCleared);updateUndoBtns();
 };
}
async function init(){
 loadSettings();
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches&&!localStorage.getItem('recapfilm-settings')){
  S.reduceMotion=true;
 }
 bind();
 applyI18n();
 S.playing=!S.reduceMotion;updatePlayBtn();
 let restored=false;
 if(S.draft)restored=await loadDraft();
 if(!restored)await loadDemo();
 histStack=[];redoStack=[];updateUndoBtns();
 requestAnimationFrame(loop);
 if('serviceWorker' in navigator){
  try{
   const reg=await navigator.serviceWorker.register('sw.js');
   reg.addEventListener('updatefound',()=>{
    const nw=reg.installing;
    if(nw)nw.addEventListener('statechange',()=>{
     if(nw.state==='installed'&&navigator.serviceWorker.controller)toast(t().updateReady);
    });
   });
  }catch(e){}
 }
 // test hook (read-only state for automated checks)
 window.__recap={S,totalDuration,pickMime,renderFrame,LAYOUTS,
  renderPoster,POSTER_LAYOUTS,POSTER_SIZES,OCCASIONS,occMilestone,makePdf,posterAuto,
  renderStoryFrame,storySegments,splitScript,buildSrt,storyDraft,pageDuration};
}
document.addEventListener('DOMContentLoaded',init);
