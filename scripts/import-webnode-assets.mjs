import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const assets = [
  {
    file: "kitchen-hero.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000077-d54a2d54a3/Glass-backsplashes-create-a-reflective-quality-in-modern-kitchen-design.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-main.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000031-652166521a/mainPic-04.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-detail-1.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000066-9e69b9e69e/kuchnia-2.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-detail-2.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000039-4383243834/autoxautomAUTOcFFFFFF%20%2810%29.webp?ph=d9ca5f60e8",
  },
  {
    file: "homepage-hero.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000217-50cbf50cc1/IMG_6520-min-scaled.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-modern-01.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000204-2ac492ac4b/DSCN0367-scaled.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-modern-02.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000210-9140d9140e/IMG_6617-min-scaled.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-modern-03.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000228-221382213a/Bielawska-1-scaled.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-modern-04.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000230-e182ce182d/Bielawska-2-scaled.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-modern-05.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000206-3227732278/DSCN0338-scaled.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-modern-06.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000207-4f1404f141/dsc_0948-scaled.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-modern-07.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000205-2b5482b54a/dsc_0896-scaled.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-modern-08.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000208-ce191ce193/DSCN0051-scaled.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-modern-09.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000216-1315413155/DSCN1714-min.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-modern-10.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000219-5d06e5d070/DSCN1712-min.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-modern-11.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000218-5138351384/DSCN1704-min.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-modern-12.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000220-e7fa8e7fa9/DSCN1759-c-min.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-modern-13.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000223-5edf35edf5/DSCN1753-min.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-modern-14.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000198-67c7767c79/DSCN1229-min.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-modern-15.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000229-46d1346d16/DSCN1218-min.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-01.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000430-8602a8602e/kuchnieklasyczne11.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-02.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000409-f0642f0645/kuchnieklasyczne44.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-03.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000410-324d4324d7/kuchnieklasyczne46.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-04.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000412-42c8f42c92/kuchnieklasyczne48.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-05.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000411-34f5234f55/kuchnieklasyczne20.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-06.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000418-b747cb747e/kuchnieklasyczne21.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-07.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000420-2cec92cecc/kuchnieklasyczne19.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-08.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000419-1814418147/kuchnieklasyczne18.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-09.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000423-e9f63e9f65/kuchnieklasyczne16.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-10.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000427-ccc24ccc26/kuchnieklasyczne15.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-11.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000428-ee4daee4dc/kuchnieklasyczne14.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-12.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000408-78a5478a56/kuchnieklasyczne9.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-13.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000434-827f6827f9/kuchnieklasyczne8.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-14.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000433-2a4962a499/kuchnieklasyczne7.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-15.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000436-e734ae734e/kuchnieklasyczne6.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-16.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000437-1c3d21c3d5/kuchnieklasyczne5.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-17.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000439-e63bce63c0/kuchnieklasyczne3.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-18.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000442-3438d3438f/kuchnieklasyczne4.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-19.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000444-f1dd9f1ddb/kuchnieklasyczne2.webp?ph=d9ca5f60e8",
  },
  {
    file: "kitchen-classic-20.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000443-f17edf17ef/kuchnieklasyczne1.webp?ph=d9ca5f60e8",
  },
  {
    file: "bathroom-hero.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000081-6e0bf6e0c1/Bochnia.webp?ph=d9ca5f60e8",
  },
  {
    file: "bathroom-detail-1.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000124-8cea28ceab/0A3A0543-Edit-26.webp?ph=d9ca5f60e8",
  },
  {
    file: "bathroom-detail-2.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000125-06f6a06f6d/0A3A0139-Edit-28.webp?ph=d9ca5f60e8",
  },
  {
    file: "bathroom-furniture.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000310-c52a3c52a5/18.webp?ph=d9ca5f60e8",
  },
  {
    file: "bathroom-detail-3.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000128-0c3c60c3ca/0A3A0462-Edit-19.webp?ph=d9ca5f60e8",
  },
  {
    file: "bathroom-detail-4.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000137-c82cec82d2/0A3A0452-Edit-18.webp?ph=d9ca5f60e8",
  },
  {
    file: "bathroom-detail-5.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000147-3772d37730/0A3A0426-Edit-12.webp?ph=d9ca5f60e8",
  },
  {
    file: "bathroom-detail-6.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000151-7f34d7f34f/0A3A0183-Edit-34.webp?ph=d9ca5f60e8",
  },
  {
    file: "bathroom-furniture-02.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000309-9fa749fa77/17.webp?ph=d9ca5f60e8",
  },
  {
    file: "bathroom-furniture-03.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000311-eeee3eeee5/16.webp?ph=d9ca5f60e8",
  },
  {
    file: "bathroom-furniture-04.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000312-0dba70dba8/15.webp?ph=d9ca5f60e8",
  },
  {
    file: "wardrobe-hero.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000287-50f8d50f8e/7.webp?ph=d9ca5f60e8",
  },
  {
    file: "wardrobe-detail-1.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000458-c22b8c22bb/szafy22_1.webp?ph=d9ca5f60e8",
  },
  {
    file: "wardrobe-detail-2.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000463-8611786119/szafy19_1.webp?ph=d9ca5f60e8",
  },
  {
    file: "wardrobe-detail-3.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000289-621ce621cf/11.webp?ph=d9ca5f60e8",
  },
  {
    file: "wardrobe-detail-4.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000288-50f2450f26/10.webp?ph=d9ca5f60e8",
  },
  {
    file: "wardrobe-detail-5.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000474-1c9101c911/szafy1_1.webp?ph=d9ca5f60e8",
  },
  {
    file: "wardrobe-detail-6.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000291-6eec96eecb/9.webp?ph=d9ca5f60e8",
  },
  {
    file: "tv-furniture-hero.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000349-d19f4d19f5/4-9.webp?ph=d9ca5f60e8",
  },
  {
    file: "tv-furniture-02.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000345-3eb553eb57/6-0.webp?ph=d9ca5f60e8",
  },
  {
    file: "tv-furniture-03.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000346-62f7962f7a/5-0.webp?ph=d9ca5f60e8",
  },
  {
    file: "tv-furniture-04.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000348-c006fc0070/3-1.webp?ph=d9ca5f60e8",
  },
  {
    file: "bookshelf-hero.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000357-6c2ec6c2ef/1-7.webp?ph=d9ca5f60e8",
  },
  {
    file: "bookshelf-02.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000358-7198671988/4-91.webp?ph=d9ca5f60e8",
  },
  {
    file: "bookshelf-03.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000356-53ccc53ccf/3-2.webp?ph=d9ca5f60e8",
  },
  {
    file: "bookshelf-04.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000359-d813ad813e/2-3.webp?ph=d9ca5f60e8",
  },
  {
    file: "pergola-hero.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000377-7f3457f348/IMG_2136-scaled.webp?ph=d9ca5f60e8",
  },
  {
    file: "pergola-detail-1.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000380-e9a2ee9a31/IMG_2414-scaled.webp?ph=d9ca5f60e8",
  },
  {
    file: "pergola-detail-2.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000384-5f1d15f1d4/IMG_2780-scaled.webp?ph=d9ca5f60e8",
  },
  {
    file: "pergola-detail-3.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000382-6b4126b414/IMG_2706-scaled.webp?ph=d9ca5f60e8",
  },
  {
    file: "pergola-detail-4.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000386-52bf252bf4/IMG_2510-scaled.webp?ph=d9ca5f60e8",
  },
  {
    file: "pergola-detail-5.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000388-a0458a0459/IMG_2358-scaled.webp?ph=d9ca5f60e8",
  },
  {
    file: "pergola-detail-6.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000393-b9f77b9f79/IMG_1917-scaled.webp?ph=d9ca5f60e8",
  },
  {
    file: "winter-garden-hero.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000539-41b5041b52/Gemini_Generated_Image_e7tmtke7tmtke7tm.webp?ph=d9ca5f60e8",
  },
  {
    file: "winter-garden-seasonal.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000533-26b2126b23/Gemini_Generated_Image_j3pon3j3pon3j3po%281%29.webp?ph=d9ca5f60e8",
  },
  {
    file: "winter-garden-detail.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000535-6564365645/Gemini_Generated_Image_4jqw3d4jqw3d4jqw%281%29.webp?ph=d9ca5f60e8",
  },
  {
    file: "terrace-hero.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000541-458d2458d4/terasa.webp?ph=d9ca5f60e8",
  },
  {
    file: "fence-hero.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000180-b3cf2b3cf4/Bartex.webp?ph=d9ca5f60e8",
  },
  {
    file: "fence-aluminium-01.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000190-3377633778/Ogrodzenie-aluminium.webp?ph=d9ca5f60e8",
  },
  {
    file: "fence-aluminium-02.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000267-3fbfb3fbfd/hlinikovy-plot-rio.webp?ph=d9ca5f60e8",
  },
  {
    file: "fence-aluminium-03.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000269-704487044a/moderni-modulove-oploceni-zalu.webp?ph=d9ca5f60e8",
  },
  {
    file: "fence-panel-01.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000242-a98a6a98aa/ogrodzenia_panelowe_03.webp?ph=d9ca5f60e8",
  },
  {
    file: "fence-gabion-01.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000245-6ad946ad96/gabiony_02-1.webp?ph=d9ca5f60e8",
  },
  {
    file: "fence-forged-01.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000196-d8fd7d8fd9/1638240796664_wrought-iron-fence.webp?ph=d9ca5f60e8",
  },
  {
    file: "gate-hero.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000254-2707b2707d/bramy_przesuwne_01.webp?ph=d9ca5f60e8",
  },
  {
    file: "gate-detail-1.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000248-058c2058c4/bramy_przesuwne_02.webp?ph=d9ca5f60e8",
  },
  {
    file: "gate-detail-2.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000257-9f2219f223/bramy_skrzydlowe_03.webp?ph=d9ca5f60e8",
  },
  {
    file: "gate-detail-3.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000256-60d4860d4a/bramy_przesuwne_04.webp?ph=d9ca5f60e8",
  },
  {
    file: "gate-detail-4.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000255-4db8b4db8c/bramy_skrzydlowe_01.webp?ph=d9ca5f60e8",
  },
  {
    file: "gate-detail-5.webp",
    url: "https://d9ca5f60e8.clvaw-cdnwnd.com/c934ab958112a9b0dac1a493500234ee/200000258-ea399ea39b/bramy_skrzydlowe_02.webp?ph=d9ca5f60e8",
  },
];

const targetDir = path.join(process.cwd(), "public", "images", "projects");

await mkdir(targetDir, { recursive: true });

for (const asset of assets) {
  const response = await fetch(asset.url);

  if (!response.ok) {
    throw new Error(`Failed to download ${asset.file}: ${response.status}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  await writeFile(path.join(targetDir, asset.file), buffer);
  console.log(`Saved ${asset.file}`);
}

console.log(`Imported ${assets.length} Studio Bartex assets.`);
