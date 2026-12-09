# القوالب

## ١. قالب كتابة السكريبت

الوصف اللي بيتكتب بيه السكريبت، وهو اللي اتبنت عليه آخر دفعتين. خليه بالشكل ده.

> اكتب سكريبت شورت لقناة تاريخ بدون ظهور شخصي. عربي مصري. من ٦٨ لـ ٨٠ كلمة (حوالي ٣٥–٤٠ ثانية بسرعة القراءة الطبيعية). خطاف يشتغل في أول ثانيتين، ومتن حقيقي في النص، ونهاية بتقفل الحكاية مش بتسيبها. كل رقم لازم يكون قابل للتحقق، والأرقام التقريبية مكتوب معاها «حوالي»، والقصص المتنازع عليها تتشال أو تتقال بصيغة الحكاية. وبعدها ٥ وصف مشاهد للصور، واحد لكل لحظة في الحكاية، بالترتيب.

### التركيب
1. **الخطاف (سطر واحد).** المفاجأة نفسها، مش مقدمة. سؤال أو رقم.
2. **المتن (٤–٦ سطور).** معلومة في كل سطر، بالترتيب الزمني أو سبب ثم نتيجة. كل سطر لازم يشد اللي بعده.
3. **القفل (سطر واحد).** يقفل الدايرة. «تابعونا» لوحدها مش نهاية — ممكن تيجي بعد القفل مش بدلًا منه.
4. **الصور (٥ سطور).** كل صورة لحظة واحدة من الحكاية، بالترتيب، وموصوفة كصورة: المكان، الناس، بيعملوا إيه، وقت اليوم، والمزاج.

### قواعد
- الأرقام على الشاشة بأرقام عربية-هندية، وفي النص المسموع زي ما بتتقال.
- ممنوع رقم مش متحقق منه. لو المصادر مختلفة، اكتب المدى.
- ممنوع سطر موجود بس عشان يملأ الوقت.
- بلاش أي موضوع اتعمل قبل كده (شوف `BRAIN/ideas.md`).
- فكرة واحدة لكل فيديو. المفاجأة التانية مكانها فيديو تاني.

### مثال (زي ما اتكتب واتنفذ)
```
Hook: جيش استراليا خسر حرب قدام طيور!

Script:
في سنة ١٩٣٢ أستراليا بعتت جيش بمدافع رشاشة عشان يحارب.. طيور. الإيمو، طيور ضخمة، كانت بتدمر محاصيل القمح. الجنود طلعوا بحوالي عشرة آلاف طلقة. بس الطيور كانت بتتفرق في مجموعات صغيرة، وكل ما يقربوا منها تجري بسرعة مش بتتلحق. الجيش انسحب بعد أسابيع، والإيمو فضل. الحكومة بعدها اضطرت تدي المزارعين مكافآت على الصيد بدل الجيش. يعني أقوى سلاح في الدنيا وقتها، خسر قدام طيور بتعرف تجري.

Stills:
1. Dusty Western Australian wheat field at dawn, a huge flock of tall emus trampling the golden crops, a farmer in a brown felt slouch hat shouting from a fence.
2. Three soldiers in khaki uniforms and wide-brim slouch hats on the back of a 1930s truck with a mounted machine gun, red dust behind them.
3. Soldiers aiming across open scrubland while dozens of emus scatter in every direction, dust clouds, running birds blurred.
4. A major in a slouch hat and military jacket looking tired and defeated, holding binoculars, emus calmly standing in the distance.
5. Farmers in flat caps and work shirts receiving a paper bounty from an official in a bowler hat, an emu silhouette on the horizon at sunset.
```

باقي السكريبتات بنفس الشكل في `BRAIN/scripts.md`.

### مع كل سكريبت
الحقائق المتحققة ومصادرها، وبتتحول لوصف الفيديو:
```
<الحقائق: التاريخ/الرقم/المصدر>
<المصادر: دومين • دومين>
<انتبه: توضيح لو فيه نقطة محتاجة حذر>
```

---

## ٢. برومبت الصور

كل صورة = وصف اللحظة (من السكريبت) + اللاحقة الثابتة دي بالحرف:

```
Painterly warm historical illustration with rich color and fine detail, cinematic composition. Every person in the scene, including background figures, has a fully rendered, clearly visible face with real facial features: open eyes with visible dark irises and pupils, a defined nose, a natural mouth, and an expression that fits the moment. Faces are drawn in detail, never blank, smooth, blurred or hidden. Every head is covered by hair, a hood, a turban, a cap, a hat or a cloth wrap with visible texture; no bare bald heads anywhere. Main characters have a warm soft-beige middle skin tone, halfway between pale ivory and sun-warmed tan. No text, no letters, no numbers, no calligraphy and no watermarks anywhere in the image. Bright, warm, high-key lighting that stays clearly readable on a dim phone screen; never a dark or near-black scene.
```

### إعدادات التوليد
- المقاس 2K، و 9:16 للشورتس و 16:9 للفيديو الطويل. لو 2K عدّى الوقت المسموح، يتولّد 1K بنفس المقاس وبعدين يتكبّر لـ 1080×1920.
- ٥ صور للشورت، ٨ للفيديو الطويل.

### تعديلات لازم على وصف اللحظة قبل ما يتضاف للاحقة
- أي مشهد ليلي أو غامق يتحول لغروب أو نهار مشرق. مثال: «burning at night» بقت «burning at dusk under a bright orange fire-lit sky».
- أي حاجة ممكن تتولّد كنص أو أرقام في الصورة تتشال من الوصف. مثال: «engraved Arabic numerals» بقت «engraved geometric rings and star markings».
- أي شخص قريب في الكادر (عالم، شخص بيبص) يتضاف له «face clearly visible, eyes open and looking toward the camera» — الوش لازم يبان بملامحه كاملة.

### مراجعة كل صورة قبل الاستخدام
- وش فاضي أو أملس من غير ملامح (عيون أو أنف أو بق مش باينين)؟ اترفض واتعاد.
- عيون مقفولة أو مش باينة أو مش في مكانها؟ اترفض واتعاد.
- راس أملس؟ اترفضت.
- لون بشرة غلط للشخصية الرئيسية؟ اترفضت.
- أي حروف أو علامة مائية في الصورة؟ اترفضت.

---

## ٣. مواصفات الصوت

- **الصوت:** Orus، بيس مصري.
- **السرعة:** طبيعية. ممنوع أي تسريع أو تغيير طبقة (TEMPO=1.0 دايمًا، وممنوع `atempo` على الملف).
- **النص:** نص السكريبت حرفيًا. **ممنوع تعديل النص بعد توليد الصوت** — الكابشن بيتبني على مطابقة النص بالكلام المسموع، وأي تعديل بيكسر التزامن.
- **التوليد:** ملف واحد لكل سكريبت، من غير أي معالجة بعده.
- **الفحص:** مدة الصوت هي أساس حساب مدة كل صورة في الفيديو (`d=(dur+(n-1)*T)/n`).
