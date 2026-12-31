(function(){
var LS='qk_lang',lang='ar';
try{lang=localStorage.getItem(LS)==='en'?'en':'ar';}catch(e){}
var EN=lang==='en',H=document.documentElement;
if(EN){H.lang='en';H.dir='ltr';H.className+=' en';}

/* ---------- CSS: desktop layout + language switch ---------- */
var css='.lsw{border:1.5px solid #1f3b63;background:#fff;color:#1f3b63;border-radius:10px;padding:6px 11px;font:800 13px Changa,sans-serif;cursor:pointer;line-height:1.2;white-space:nowrap}'
+'.nav .lsw{margin:6px 8px}'
+'html.en body{direction:ltr}html.en input,html.en select,html.en textarea{text-align:left!important}'
+'html.en .sbar input,html.en .mcf input,html.en .mcf select,html.en .card input{text-align:left}'
+'html.en .badge{right:auto;left:10px}html.en .dlogo{right:auto;left:10px}html.en .vcard .ico{left:auto;right:10px}'
+'html.en h1,html.en .ptitle{font-family:Lalezar,Changa,sans-serif}'
+'html.i18n-wait body{visibility:hidden}'
+'#qkOv{display:none;position:fixed;inset:0;z-index:998;background:rgba(246,240,226,.35);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}'
+'body.qk-gate #qkOv{display:block}body.qk-gate{overflow:hidden}'
+'body.qk-gate #gate{position:fixed!important;left:50%;top:4vh;transform:translateX(-50%);width:min(92vw,440px);max-height:92vh;overflow:auto;z-index:999;margin:0!important;animation:none!important;order:0!important;grid-column:auto!important;box-shadow:0 18px 50px rgba(31,59,99,.35)}'
+'@media(min-width:900px){'
+'html{background:#f6f0e2}'
+':root{--w:1180px}body:has(#hs){--w:1000px}body{max-width:var(--w)}.hs{height:440px;margin:0;border-radius:16px;overflow:hidden}'
+'.top{margin:0 calc(50% - 50vw);padding:0 max(20px,calc(50vw - var(--w)/2 + 20px));height:68px}'
+'.top .logo{height:54px}'
+'.drawer{inset:68px 0 auto 0;max-width:none;margin:0;padding:6px max(20px,calc(50vw - var(--w)/2 + 20px)) 14px}'
+'.hero{margin:0 calc(50% - 50vw);padding:48px max(20px,calc(50vw - 340px)) 52px}'
+'.hero h1{font-size:42px}'
+'.hint{font-size:14px}'
+'.sec{padding:34px 20px 0}.sec h2{font-size:22px;margin-bottom:16px}'
+'.row{flex-wrap:wrap;overflow:visible;margin:0;padding:0 0 6px;gap:16px;scroll-snap-type:none}'
+'.sec:has(>.row>.tile){display:inline-block;vertical-align:top;padding-left:20px;padding-right:0}.sec:has(>.row>.tile) .row{flex-wrap:nowrap}.sec:has(>.row>.tile):not(:has(>h2)){padding-top:83px}'
+'.tile{flex:0 0 178px;font-size:15px;padding:18px 8px}.tile small{font-size:12.5px}'
+'.promo{flex:1 1 30%}'
+'.ucard{flex:0 0 calc(33.333% - 11px)}'
+'.dcard{flex:0 0 calc(33.333% - 11px);height:200px}'
+'.area{flex:0 0 160px}'
+'.banner{margin:30px 20px 0}.card{margin:28px 20px 0}'
+'.sel,.stabs,.srch{margin-left:20px;margin-right:20px;padding-left:0;padding-right:0}'
+'.sel{padding-top:14px}.sel select{max-width:240px}'
+'.chips{padding:14px 20px 4px}'
+'#list{display:grid;grid-template-columns:repeat(3,1fr);gap:0 16px;padding:0 20px}'
+'#list .vcard{margin:16px 0 0}'
+'.vcard .ph{height:190px}'
+'.res{padding:0 20px}'
+'.sheet{max-width:560px;border-radius:22px}'
+'footer{padding:36px 20px 14px}'
+'.wrap{max-width:760px!important}'
+'}'
+'@media(min-width:1500px){:root{--w:1280px}}';
var st=document.createElement('style');st.id='i18n-css';st.textContent=css;
(document.head||H).appendChild(st);
if(EN){H.className+=' i18n-wait';}

/* ---------- translation data ---------- */
/* regex patterns (applied first, in order) */
var RX=[
[/^\s*كل\s*$/,'Every'],
[/بعد (\d+) سنين هتكون كسبت إيجارات/g,'After $1 years you will have earned rent of'],
[/بفكر أشتري في خلال (\d+) شهور/g,'Thinking of buying within $1 months'],[/بيفكر يشتري خلال (\d+) شهور/g,'Thinking of buying within $1 months'],
[/(\d[\d,.]*)\s*(?:ج\.م|جنيه|ج)(?![\u0621-\u064A])/g,'$1 EGP'],
[/\b1\s*غرف/g,'1 bedroom'],[/\b(\d+)\s*غرف/g,'$1 bedrooms'],
[/\b1\s*حمام/g,'1 bathroom'],[/\b(\d+)\s*حمام/g,'$1 bathrooms'],
[/(\d[\d,.]*)\s*م²/g,'$1 m²'],
[/\b1\s*قسط/g,'1 installment'],[/(\d+)\s*قسط(?![\u0621-\u064A])/g,'$1 installments'],
[/(\d+)\s*سنين/g,'$1 years'],[/(\d+)\s*سنة/g,'$1 years'],
[/\b1\s*شهر/g,'1 month'],[/(\d+)\s*شهور/g,'$1 months'],[/(\d+)\s*شهر(?![\u0621-\u064A])/g,'$1 months'],
[/(\d+)\s*وحدة(?![\u0621-\u064A])/g,'$1 units'],
[/(\d[\d,.]*)\s*مليون(?![\u0621-\u064A])/g,'$1 million'],
[/القسط كل (\d+) شهور/g,'Installment every $1 months'],
[/،/g,','],[/؟/g,'?']
];
/* phrases and words (longest first at runtime) */
var D=[
['ميزانيتك Your budget','Your budget'],['وحدات للبيع Units for sale','Units for sale'],['ريسيل Resale','Resale'],['مطور Developer','Developer'],['الاستثمار Investment','Investment'],
['ميزانيتك','Your budget'],['وحدات للبيع','Units for sale'],['ريسيل','Resale'],['مطور','Developer'],['الاستثمار','Investment'],
['وحدات مختارة مع خطة استثمارها','Selected units with their investment plan'],
['ايجارك يغطي القسط؟','Does your rent cover the installment?'],
['الإيجار يسدد القسط؟','Does rent pay the installment?'],['الإيجار','Will rent'],['يسدد القسط؟','cover the installment?'],
['كلمنا واتساب','Chat on WhatsApp'],['كلمنا','Contact us'],
['الشقة بـ','A'],['؟ حاضر…',' apartment? Sure...'],['بس بـ','but for '],['كام','how much'],['بفلوس النهاردة؟','in today\'s money?'],
['الشقة بـ ١٠ مليون؟ حاضر…','A 10 million apartment? Sure...'],
['عندي كاش','I have cash'],['احسب وحدة معينة','Calculate a specific unit'],
['شوف تجيب إيه','See what you can get'],['اكتب الكاش وشوف كل وحدة يغطيها','Enter your cash and see which units it covers'],
['الكاش اللي معاك (جنيه)','Cash you have (EGP)'],['الكاش اللي معاك','Cash you have'],
['سعر الوحدة بالتقسيط (جنيه)','Unit price on installments (EGP)'],
['المقدم %','Down payment %'],['المقدم (%)','Down payment (%)'],['عدد الأقساط','Number of installments'],['القسط كل قد إيه','Installment every'],
['اختار','Choose'],['شهر','month'],['شهور','months'],['سنة','year'],['سنين','years'],
['شوف الأرقام','See the numbers'],['حسبتك','Your numbers'],['اللي كاشك يجيبه','What your cash gets you'],
['اكتب كاشك وشوف اللي تقدر تجيبه','Enter your cash and see what you can afford'],
['شقق من ملّاكها بخطة سداد','Apartments from their owners with a payment plan'],
['أسعار وخطط سداد المطوّر','Developer prices and payment plans'],
['اعرف الإيجار يغطي القسط من أنهي سنة','Find out from which year rent covers the installment'],
['احسبها بنفسك','Calculate it yourself'],['اكتب الكاش فوق وشوف الأرقام الحقيقية','Enter your cash above to see the real numbers'],
['محتاج حد يشرحلي؟','Need someone to explain?'],['محتاج حد يشرحلي','Need someone to explain'],
['سيب رقمك ونرجعلك','Leave your number and we will call you back'],['سيب رقمك وأرجعلك بالوحدة المناسبة.','Leave your number and we will get back to you with the right unit.'],
['سيب رقمك','Leave your number'],
['وحدات ريسيل في إسكندرية','Resale units in Alexandria'],['وحدات ريسيل','Resale units'],['شوف الكل','See all'],['المطوّرين','Developers'],
['عايز تبيع وحدتك؟','Want to sell your unit?'],['ابعتلنا تفاصيلها وهنقولك تتباع بكام.','Send us its details and we will tell you what it can sell for.'],
['سيب تفاصيلها','Send its details'],['أهم المناطق','Top areas'],['الإسكندرية','Alexandria'],['بالم هيلز','Palm Hills'],['6 أكتوبر','6th of October'],['بادية','Badya'],['القاهرة الجديدة','New Cairo'],
['سيب بياناتك ونرجعلك، أو كلمنا واتساب على طول.','Leave your details and we will call you back, or message us on WhatsApp right away.'],
['ابعتلي حد يشرحلي','Have someone explain it to me'],['وصلنا، هنرجعلك قريب.','Got it, we will get back to you soon.'],
['قبل الإمضا … غير بعدها','Before You Sign ... not after'],['يوتيوب «قبل الإمضا»','«Before You Sign» on YouTube'],
['قبل الإمضا','Before You Sign'],
/* names */
['بالم هيلز إسكندرية','Palm Hills Alexandria'],['بالم هيلز بادية','Palm Hills Badya'],['أليكس ويست · الإسكندرية','Alex West · Alexandria'],['أليكس ويست','Alex West'],
['كاش عند المطوّر','Cash at the developer'],['كاش بالكامل بدون أقساط','Full cash, no installments'],['كاش بالكامل · بدون أقساط','Full cash · no installments'],['كاش بالكامل','Full cash'],['كاش (دفعة واحدة)','Cash (one payment)'],['كاش','Cash'],
['المقدم + الأقساط','Down payment + installments'],['المقدم','Down payment'],['مقدم','Down payment'],['القسط ربع السنوي','Quarterly installment'],['القسط','Installment'],['الأقساط','Installments'],['قسط','installment'],
['الخصم','Discount'],['الدفع','Payment'],['تدفع','You pay'],['يفضلك','You keep'],['الحسبة','The plan'],['الإجمالي','Total'],['الباقي','Remaining'],['بدون','None'],
['فكرتنا: مقدم + استثمار','Our idea: down payment + investment'],
['السعر','Price'],['إجمالي السعر','Total price'],['الاستلام','Delivery'],['استلام فوري','Immediate delivery'],['استثمار','Investment'],
['وحدة','unit'],['شقة','Apartment'],['فيلا','Villa'],['تاون هاوس','Townhouse'],['بنتهاوس','Penthouse'],
['الاسم','Name'],['اسمك','Your name'],['اكتب اسمك','Enter your name'],['رقم الموبايل','Mobile number'],['موبايلك','Your mobile'],['الموبايل 01xxxxxxxxx','Mobile 01xxxxxxxxx'],
['اكتب اسمك وموبايلك:','Enter your name and mobile:'],['اكتب اسمك.','Enter your name.'],
['اكتب اسمك وموبايل مصري صحيح.','Enter your name and a valid Egyptian mobile number.'],
['رقم الموبايل مش صح. اكتب رقم مصري 11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015، أو رقم دولي بـ + وكود الدولة.','The mobile number is not valid. Enter an 11-digit Egyptian number starting with 010, 011, 012 or 015, or an international number with + and the country code.'],
['اكتب الكاش اللي معاك.','Enter the cash you have.'],['كمّل أرقامك الأول.','Complete your numbers first.'],['كمّل كل الخانات الأول عشان نحسبلك.','Fill in all the fields first so we can calculate for you.'],
['النت وقع؟ جرب تاني.','Connection dropped? Try again.'],['راجع الأرقام.','Check the numbers.'],['الكاش اللي معاك مش بيغطي المقدم.','Your cash does not cover the down payment.'],
['بنحسب…','Calculating…'],['بحسبلك...','Calculating...'],
['بتفكر تشتري إمتى؟','When are you thinking of buying?'],['بشتري دلوقتي ومحتاج مساعدة','Buying now and need help'],['بفكر أشتري في خلال ٦ شهور','Thinking of buying within 6 months'],['باخد فكرة بس ومش بفكر أشتري','Just getting an idea, not planning to buy'],
['شوف باقي الحسبة','See the rest of the calculation'],['وريني باقي النتايج','Show me the rest of the results'],
['حاسبة قبل الإمضا','Before You Sign calculator'],['حاسبة عائد الإيجار','Rental yield calculator'],
['الإيجار هيغطي القسط من أنهي سنة؟ وقيمة الوحدة هتبقى كام؟','From which year will rent cover the installment, and what will the unit be worth?'],
['الإيجار هيغطي القسط؟ حاسبة قبل الإمضا','Will rent cover the installment? Before You Sign calculator'],
/* sell page */
['بيع وحدتك ريسيل','Sell your resale unit'],['بيع وحدتك','Sell your unit'],['بيع وحدة - قيد المراجعة','Unit sale - under review'],
['اكتب تفاصيل الوحدة وخطة السداد وسعرك. هنراجعها ونرد عليك بالقبول أو الرفض.','Write the unit details, payment plan and your price. We will review it and reply with an acceptance or rejection.'],
['عندك وحدة وعايز تبيعها؟ ابعت تفاصيلها وخطة السداد وسعرك وهنراجعها ونرد عليك.','Have a unit you want to sell? Send its details, payment plan and your price and we will review it and reply.'],
['بيانات الوحدة','Unit details'],['المشروع','Project'],['الكمبوند / المشروع','Compound / project'],['المنطقة / المدينة','Area / city'],['نوع الوحدة (شقة، فيلا...)','Unit type (apartment, villa...)'],
['المساحة (م²)','Area (m²)'],['عدد الغرف','Number of bedrooms'],['الغرف','Bedrooms'],['سنة الاستلام','Delivery year'],['الاستلام (فوري / سنة / ...)','Delivery (immediate / year / ...)'],
['اللي اتدفع للمطوّر (جنيه)','Paid to the developer so far (EGP)'],['إجمالي السعر (جنيه)','Total price (EGP)'],['السعر اللي عايزه (جنيه)','Your asking price (EGP)'],['سعر الوحدة (ج)','Unit price (EGP)'],
['القسط (جنيه)','Installment (EGP)'],['القسط كل كام شهر (1 / 3 / 6 / 12)','Installment every how many months (1 / 3 / 6 / 12)'],['عدد الأقساط المتبقية','Remaining installments'],
['خطة السداد','Payment plan'],['طريقة الدفع','Payment method'],['تقسيط','Installments'],
['ابعت للمراجعة','Send for review'],['اتبعت للمراجعة ✅','Sent for review ✅'],['اتبعت للمراجعة','Sent for review'],
['طلبك دلوقتي «قيد المراجعة». هنراجعه ونرد عليك بالقبول أو الرفض.','Your request is now under review. We will review it and reply with an acceptance or rejection.'],
['بضغطك هنا بتسجّل اسمك ورقمك واختيارك، وممكن نتواصل معاك واتساب على رقمك.','By pressing here you register your name, number and choice, and we may contact you on WhatsApp.'],
['مهتم بـ (مثال: بادية 3 غرف)','Interested in (e.g. Badya 3 bedrooms)'],
/* resale */
['شقق ريسيل في الإسكندرية','Resale apartments in Alexandria'],['ابحث بالمنطقة أو الكمبوند أو المساحة','Search by area, compound or size'],
['لحد 7,430,000','Up to 7,430,000'],['لحد 9,000,000','Up to 9,000,000'],['صورة الوحدة','Unit photo'],
['ابعتلي شيت الإكسيل واتساب','Send me the Excel sheet on WhatsApp'],['اطلب الإكسيل على واتساب 📊','Request the Excel sheet on WhatsApp 📊'],['عايز الحسبة دي في ملف إكسيل؟','Want this calculation in an Excel file?'],
['واتساب عن الوحدة','WhatsApp about the unit'],['اسأل عنها واتساب','Ask about it on WhatsApp'],['احسبها بفلوس النهاردة','Calculate it in today\'s money'],['واتساب','WhatsApp'],['📞 اتصل','📞 Call'],['اتصل','Call'],['أو اتصل بنا: 01035296292','Or call us: 01035296292'],
['خطة السداد','Payment plan'],['حسبة وحدة:','Unit calculation:'],['المتبقي:','Remaining:'],['المتبقي','Remaining'],['المتبقي بعد المقدم','Remaining after the down payment'],
['مقدم 5% + 5% بعد 3 شهور · 12 سنة','5% down + 5% after 3 months · 12 years'],
['٣ غرف | دور خامس | استلام فوري','3 bedrooms | 5th floor | Immediate delivery'],['٣ غرف | استلام خلال سنة','3 bedrooms | Delivery within a year'],['٣ غرف | ٢ حمام | استلام يونيو ٢٠٢٧','3 bedrooms | 2 bathrooms | Delivery June 2027'],
['كاش مرة واحدة سنة','One cash payment in'],['هتدفع كاش','Pay in cash'],
/* unit */
['تفاصيل شقة ريسيل في أليكس ويست الإسكندرية','Resale apartment details in Alex West Alexandria'],['شقق ريسيل في الإسكندرية أليكس ويست بخطة سداد','Resale apartments in Alex West Alexandria with a payment plan'],
['الأقساط:','Installments:'],['السعر:','Price:'],['القسط:','Installment:'],['أوفر:','Saves:'],['الكاش المطلوب:','Cash needed:'],
['بالم هيلز إسكندرية وبادية و97 Hills','Palm Hills Alexandria, Badya and 97 Hills'],['وحدات المطوّر:','Developer units:'],['وحدات المطور','Developer units'],
['← كل المطوّرين','← All developers'],['المشروع:','Project:'],['تبدأ من','starts from'],
['شقق وفيلات وتاون هاوس من المطوّر: بالم هيلز إسكندرية وبادية 6 أكتوبر و97 Hills.','Apartments, villas and townhouses from the developer.'],
['الكاش المطلوب','Cash needed'],['السعر المطلوب:','Required price:'],['المقدم المطلوب (جنيه)','Required down payment (EGP)'],
['الكاش ده مش بيغطي أي وحدة لحد آخر الخطة. كلمنا واتساب نشوف بدائل.','This cash does not cover any unit through the end of the plan. Message us on WhatsApp and we will look at alternatives.'],
['ج بعد الاستلام.','EGP after delivery.'],
['كاش مرة واحدة','One cash payment'],
['أرقام تقديرية على افتراضاتك، مش وعد بعائد. الإيجار بيبدأ في سنة الاستلام وبيزيد كل سنة بعدها.','Figures are based on your assumptions, not a promise of return. Rent starts in the delivery year and rises every year after.'],
/* rent / investment */
['اسمك','Your name'],['بتفكر تشتري إمتى؟','When are you thinking of buying?'],
['الاستثمار مش بيغطي الخطة كلها','The investment does not cover the whole plan'],['الاستثمار بيغطي الأقساط لحد آخر قسط 🎉','The investment covers the installments up to the last one 🎉'],
['تنبيه: هتفضل تدفع من جيبك','Note: you will keep paying out of pocket'],['بعد الاستلام.','after delivery.'],
['مش هتدفع من جيبك','You will not pay out of pocket'],['اللي هتدفعه من جيبك','What you pay out of pocket'],['اللي هتدفعه','What you pay'],
['سنة بداية الأقساط','Installments start year'],['إيجار أول سنة (ج)','First-year rent (EGP)'],['إيجار السنة وقت الاستلام (ج)','Rent in the delivery year (EGP)'],['سنة الشراء','Purchase year'],
['مدة الأقساط (سنين)','Installment period (years)'],['قيمة القسط','Installment amount'],['مدة الأقساط','Installment period'],['قيمتها بفلوس النهاردة:','Its value in today\'s money:'],['قيمتها','Its value'],
['السنة الأولى','First year'],['السنة التانية','Second year'],['السنة التالتة','Third year'],['السنة','Year'],['أول السنة','Start of year'],['آخر السنة','End of year'],['العائد','Return'],
['العائد السنوي ROI (إجمالي الإيجارات لحد السنة دي ÷ سعر الوحدة كامل)','Annual ROI (total rent up to this year ÷ full unit price)'],
['العائد على اللي دفعته ROE (إجمالي الإيجارات لحد السنة دي ÷ إجمالي اللي دفعته لحد السنة دي: المقدم + الأقساط)','Return on what you paid, ROE (total rent up to this year ÷ total paid up to this year: down payment + installments)'],
['سنة التعادل (الإيجار بيغطي القسط)','Break-even year (rent covers the installment)'],['سنة التعادل','Break-even year'],['مفيش تعادل','No break-even'],['مفيش في المدة','None within the period'],
['السنة اللي مش هتدفع بعدها من جيبك (الإيجار بيغطي القسط)','Year after which you stop paying out of pocket (rent covers the installment)'],
['السنة اللي هتبدأ تأجر فيها','The year you start renting out'],['بعد 5 سنين هتكون كسبت إيجارات','After 5 years you will have earned rent of'],['بعد 5 سنين','After 5 years'],
['هيفضلك في الآخر','You will be left with'],['بتخلص في السنة','Ends in'],['يفضلك في الآخر','You keep at the end'],
['كاش مرة واحدة سنة','One cash payment in'],['مفيش أقساط: دفعت كاش مرة واحدة سنة','No installments: paid cash once in'],
['ده سيناريو متحفّظ جداً (الحالة الصعبة قوي)','This is a very conservative scenario (a hard case)'],
['يعني خطة التقسيط دي بتوفر لك من تمنها حوالي','So this installment plan saves you about'],['مقارنة بسعرها كاش النهاردة.','compared with its cash price today.'],
['من اللي دفعته، والوحدة هتبقى سعرها','of what you paid, and the unit will be priced at'],
['+ جزء من زيادة سعر الوحدة','+ part of the unit price increase'],['المتجمّع','accumulated'],['= اللي دفعته)','= what you paid)'],
['عايز الحسبة دي في ملف إكسيل؟','Want this calculation in an Excel file?'],
['وحدات مختارة مع خطة استثمارها | قبل الإمضا','Selected units with their investment plan | Before You Sign'],
['بنجمع لكم أفضل الفرص','We collect the best opportunities for you'],
['محلات وأستوديوهات وإدارية، مع العائد المتوقع للإيجار.','Shops, studios and offices, with the expected rental return.'],
['رسوم إضافية: صيانة 310,000 + مرافق 155,000 + تنازل 310,000 (إجمالي 775,000 ج)','Extra fees: maintenance 310,000 + utilities 155,000 + transfer 310,000 (total 775,000 EGP)'],
['المتبقي بعد الكاش 520,000 ج على أقساط ربع سنوية','Remaining after cash: 520,000 EGP in quarterly installments'],
['أرقام تقديرية','Estimated figures'],['اكتب اسم الكمبوند والمقدم.','Enter the compound name and the down payment.'],
['أهلاً، عايز أعرف تفاصيل أكتر عن:','Hello, I want to know more about:'],
['استثمار عقاري','Real estate investment'],['مشروع','Project'],['ملف','File'],
['مهتم بـ','Interested in'],['كل','every'],['اختار المطوّر وشوف مشاريعه ووحداته.','Choose a developer and see its projects and units.'],['شوف الوحدات','See the units'],['احسب','Calculate'],['ابعتلي شيت الإكسل واتساب','Send me the Excel sheet on WhatsApp'],['بعائد إيجار','With rental yield'],['الإيجار والقسط','Rent and installment'],['وحدات','Units'],['الإيجار هيغطي القسط؟','Will rent cover the installment?'],
['ربع سنوي','quarterly'],['نصف سنوي','every 6 months'],['شهري','monthly'],['سنوي','yearly'],['بعد','after'],['سعر الوحدة','Unit price'],['سعر','Price'],['إيجار','Rent'],['بفلوس النهاردة','in today\'s money'],['قيد المراجعة','under review'],['اللي دفعته','what you paid'],['إجمالي','Total'],
['السعر النهائي (بيتحسب لوحده: المقدم + الأقساط)','Final price (calculated: down payment + installments)'],['اكتب اسم الكمبوند والمقدم.','Enter the compound name and the down payment.'],['مثال:','e.g.'],['صف أول النادي','first row on the club'],['دور خامس','5th floor'],['استلام خلال سنة','Delivery within a year'],['استلام يونيو','Delivery June'],['استلام','Delivery'],['حمام','bathroom'],['غرف','bedrooms'],['أكتوبر','October'],
['م²','m²'],['ج','EGP'],['جنيه','EGP'],['مليون','million'],['أكتر','more'],['إلى','to'],['على','on'],['في','in']
];
D.forEach(function(p){p[0]=dig(p[0]).replace(/،/g,',').replace(/؟/g,'?');});
D.sort(function(a,b){return b[0].length-a[0].length;});
var DX=D.map(function(p){var e=p[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return [new RegExp('(?<![\\u0621-\\u064A\\u0671-\\u06D3])'+e+'(?![\\u0621-\\u064A\\u0671-\\u06D3])','g'),p[1]];});
/* arabic-mode: drop the english half of bilingual labels */
var STRIP=[['ميزانيتك Your budget','ميزانيتك'],['وحدات للبيع Units for sale','وحدات للبيع'],['ريسيل Resale','ريسيل'],['مطور Developer','مطور'],['الاستثمار Investment','الاستثمار']];

function dig(s){return s.replace(/[٠-٩]/g,function(d){return String.fromCharCode(d.charCodeAt(0)-1584);});}
function tr(s){
 if(EN){
  if(!/[\u0600-\u06FF]/.test(s))return s;
  var o=dig(s),i;
  for(i=0;i<RX.length;i++)o=o.replace(RX[i][0],RX[i][1]);
  for(i=0;i<DX.length;i++)o=o.replace(DX[i][0],DX[i][1]);
  return o;
 }
 for(var j=0;j<STRIP.length;j++)if(s.indexOf(STRIP[j][0])>=0)s=s.split(STRIP[j][0]).join(STRIP[j][1]);
 return s;
}
var ATTR=['placeholder','title','aria-label','alt','value'];
function node(n){
 if(n.nodeType===3){var v=n.nodeValue,t=tr(v);if(t!==v)n.nodeValue=t;return;}
 if(n.nodeType!==1)return;
 var tg=n.tagName;if(tg==='SCRIPT'||tg==='STYLE'||tg==='NOSCRIPT')return;
 for(var i=0;i<ATTR.length;i++){var a=ATTR[i];if(a==='value'&&!(tg==='OPTION'||(tg==='INPUT'&&(n.type==='button'||n.type==='submit'))))continue;var av=n.getAttribute&&n.getAttribute(a);if(av){var at=tr(av);if(at!==av)n.setAttribute(a,at);}}
 for(var c=n.firstChild;c;c=c.nextSibling)node(c);
}
var busy=false,mo;
function run(root){if(busy)return;busy=true;try{node(root);}finally{busy=false;}}
function addToggle(){
 if(document.getElementById('lsw'))return;
 var b=document.createElement('button');b.id='lsw';b.className='lsw';b.type='button';
 b.textContent=EN?'عربي':'EN';b.setAttribute('aria-label',EN?'التبديل للعربي':'Switch to English');
 b.onclick=function(){try{localStorage.setItem(LS,EN?'ar':'en');}catch(e){}location.reload();};
 var act=document.querySelector('.top .act'),nav=document.querySelector('nav.nav');
 if(act){act.insertBefore(b,act.firstChild);}
 else if(nav){nav.appendChild(b);}
 else{b.style.cssText='position:fixed;top:10px;left:10px;z-index:50';document.body.appendChild(b);}
}

/* lead-form modal: the page behind stays blurred until the form is sent */
function gateChk(){
 var g=document.getElementById('gate'),b=document.body;if(!g||!b)return;
 var show=getComputedStyle(g).display!=='none'&&!!document.getElementById('out')&&document.getElementById('out').style.display!=='none';
 if(show&&!document.getElementById('qkOv')){var o=document.createElement('div');o.id='qkOv';b.appendChild(o);}
 if(show&&g.parentNode!==b)b.appendChild(g);
 b.classList.toggle('qk-gate',show);
}
function start(){
 addToggle();
 if(EN){document.title=tr(document.title);}
 run(document.body);
 mo=new MutationObserver(function(ms){
  if(busy)return;
  busy=true;try{ms.forEach(function(m){
   if(m.type==='characterData'){node(m.target);}
   else if(m.type==='attributes'){var v=m.target.getAttribute(m.attributeName);if(v){var t=tr(v);if(t!==v)m.target.setAttribute(m.attributeName,t);}}
   else m.addedNodes.forEach(function(n){node(n);});
  });}finally{busy=false;}
 });
 mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','value']});

 setInterval(gateChk,120);
 H.className=H.className.replace(' i18n-wait','');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
setTimeout(function(){H.className=H.className.replace(' i18n-wait','');},1500);
window.__qkTr=tr;
})();

/* ---------- header nav (desktop) ---------- */
(function(){
var EN=false;try{EN=localStorage.getItem('qk_lang')==='en';}catch(e){}
var MW=EN?1280:1100;var css='.qknav{display:none}@media(min-width:'+MW+'px){.qknav{display:flex;align-items:center;gap:2px;flex:1;justify-content:center;margin:0 10px;min-width:0}.qknav a{white-space:nowrap;font-weight:700;font-size:'+(EN?'13.5':'14')+'px;color:#1f3b63;text-decoration:none;padding:8px '+(EN?'7':'9')+'px;border-radius:9px;border-bottom:3px solid transparent}.qknav a:hover{background:#f6f0e2}.qknav a.on{color:#e8772e;border-bottom-color:#e8772e;border-radius:9px 9px 0 0}.top .menu{display:none!important}.top>a{flex:0 0 auto}.top .act{flex:0 0 auto}.top .cta{white-space:nowrap}.qknav{overflow:visible}}';
var L=EN?[['Home','index.html',''],['Resale','resale.html',''],['Developer','developer.html',''],['Projects map','map.html',''],['Your budget','index.html#top',''],['Calculate your unit','index.html#calc','#calc'],['Installment calculator','installments.html',''],['Rent vs installment','rent.html',''],['Sell your unit','sell.html',''],['Real estate financing','index.html#finance','#finance'],['Contact','index.html#help','#help']]:[['الرئيسية','index.html',''],['ريسيل','resale.html',''],['مطوّر','developer.html',''],['خريطة المشاريع','map.html',''],['ميزانيتك','index.html#top',''],['احسب وحدتك','index.html#calc','#calc'],['احسب قسطك','installments.html',''],['ايجارك يغطي القسط','rent.html',''],['بيع وحدتك','sell.html',''],['تمويل عقاري','index.html#finance','#finance'],['كلمنا','index.html#help','#help']];
function file(){var f=location.pathname.split('/').pop();return f||'index.html';}
function build(){var top=document.querySelector('.top');
 (function(){var f=file();if(f==='unit.html')f='resale.html';var items=L.map(function(x){var cur=(x[1].split('#')[0]===f&&!x[2]&&f!=='index.html')||(f==='index.html'&&x[1]==='index.html'&&!location.hash);return '<a href="'+x[1]+'"'+(cur?' class="on"':'')+'>'+x[0]+'</a>';}).join('');
  var d=document.getElementById('dr');if(d&&!d.getAttribute('data-qk')){d.innerHTML=items;d.setAttribute('data-qk','1');Array.prototype.forEach.call(d.querySelectorAll('a'),function(a){a.addEventListener('click',function(){d.classList.remove('on');});});}
  var n=document.querySelector('nav.nav');if(n&&!n.getAttribute('data-qk')){n.innerHTML=items;n.setAttribute('data-qk','1');}})();
 if(!top&&document.querySelector('nav.nav')&&!document.querySelector('.qktop')){var lg=document.querySelector('header .logo,.logo');var bar=document.createElement('div');bar.className='qktop';var la=document.createElement('a');la.href='index.html';if(lg){var im=document.createElement('img');im.src=lg.src;im.alt='';im.style.cssText='height:54px;width:auto;object-fit:contain';la.appendChild(im);}bar.appendChild(la);var act=document.createElement('div');act.className='act';act.style.cssText='display:flex;align-items:center;gap:6px';var t2=document.createElement('button');t2.className='lsw';t2.type='button';t2.textContent=EN?'\u0639\u0631\u0628\u064a':'EN';t2.onclick=function(){try{localStorage.setItem('qk_lang',EN?'ar':'en');}catch(e){}location.reload();};act.appendChild(t2);var wa=document.createElement('a');wa.href='https://wa.me/201035296292';wa.textContent=EN?'Contact us':'\u0643\u0644\u0645\u0646\u0627';wa.style.cssText='background:#e8772e;color:#fff;border-radius:10px;padding:8px 14px;font-weight:800;font-size:14px';act.appendChild(wa);bar.appendChild(act);document.body.insertBefore(bar,document.body.firstChild);document.documentElement.className+=' qkpg';top=bar;
  var sx=document.createElement('style');sx.textContent='.qktop{display:none}@media(min-width:'+(EN?1280:1100)+'px){.qktop{display:flex;position:fixed;top:0;left:0;right:0;z-index:30;background:#fffdf7;height:68px;align-items:center;justify-content:space-between;padding:0 max(20px,calc(50vw - 590px));border-bottom:1px solid #e4dac2}.qkpg body{padding-top:68px}.qktop a{text-decoration:none}.qkpg nav.nav,.qkpg header .logo{display:none!important}}';document.head.appendChild(sx);}
 if(!top||top.querySelector('.qknav'))return;
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var nav=document.createElement('nav');nav.className='qknav';
 L.forEach(function(x){var a=document.createElement('a');a.href=x[1];a.textContent=x[0];a.setAttribute('data-f',x[1].split('#')[0]);a.setAttribute('data-h',x[2]);nav.appendChild(a);});
 var logo=top.querySelector('a');(logo||top.firstChild).after(nav);mark();fitNav();window.addEventListener('hashchange',mark);window.addEventListener('resize',function(){clearTimeout(window.__qkfit);window.__qkfit=setTimeout(fitNav,120);});if(document.fonts&&document.fonts.ready){document.fonts.ready.then(fitNav);}setTimeout(fitNav,300);setTimeout(fitNav,1200);}
function fitNav(){
 var top=document.querySelector('.top'),nav=document.querySelector('.qknav');
 if(!top||!nav)return;
 if(getComputedStyle(nav).display==='none')return;
 var menu=top.querySelector('.menu'),links=nav.querySelectorAll('a');
 var baseFS=EN?13.5:14,basePad=EN?7:9,fs=baseFS,lg=top.querySelector('.logo');
 var lgH=lg?lg.style.height:'';
 function apply(size,pad){for(var i=0;i<links.length;i++){links[i].style.fontSize=size+'px';links[i].style.padding='7px '+pad+'px';}}
 apply(baseFS,basePad);
 if(lg)lg.style.height=lgH;
 nav.style.display='';
 if(menu)menu.style.removeProperty('display');
 var guard=0;
 while(nav.scrollWidth>nav.clientWidth+1&&fs>10.5&&guard<24){fs-=0.5;guard++;apply(fs,Math.max(4,Math.round(fs*0.5)));}
 if(nav.scrollWidth>nav.clientWidth+1&&lg){
  lg.style.height='42px';guard=0;
  while(nav.scrollWidth>nav.clientWidth+1&&fs>10&&guard<16){fs-=0.5;guard++;apply(fs,4);}
 }
 if(nav.scrollWidth>nav.clientWidth+1){
  nav.style.display='none';
  if(menu)menu.style.setProperty('display','block','important');
 }
}
function mark(){var f=file(),h=location.hash;if(f==='unit.html')f='resale.html';var on=null;
 var as=document.querySelectorAll('.qknav a');Array.prototype.forEach.call(as,function(a){a.className='';});
 Array.prototype.forEach.call(as,function(a){var af=a.getAttribute('data-f'),ah=a.getAttribute('data-h');
  if(af!==f)return;
  if(f==='index.html'){if(ah&&ah===h)on=a;else if(!ah&&!h&&a.getAttribute('href')==='index.html')on=a;}
  else on=a;});
 if(on)on.className='on';}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
