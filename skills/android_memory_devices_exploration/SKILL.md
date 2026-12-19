# استكشاف أجهزة الذاكرة المشتركة على أندرويد

## المسار غير المطروق - الملخص

### 1. /dev/ion
- موجود (major=10, minor=63)، يفتح بنجاح
- **لكن**: ION_IOC_ALLOC يرفض كل المعاملات (EINVAL=22)
- Heaps حقيقية في device tree: `ion:heap@3` و `ion:heap@4` (heap IDs 3, 4)
- الاستنتاج: درايفر stub للتوافق، heaps الحقيقية غير مكشوفة عبر API القياسي

### 2. /dev/ashmem
- موجود، يفتح بنجاح
- أوامر عاملة: GET_SIZE (nr=1)، SET_NAME (nr=2)، PIN (nr=4)، أمر مجهول (nr=6)
- **مفقود**: SET_SIZE (nr=0) — الحجم ثابت 0
- النتيجة: mmap مستحيل، درايفر جزئي/مخصص

### 3. /dev/mali0
- جهاز Mali GPU (major=10, minor=17، system:graphics)
- يفتح لكن **كل ioctl ترجع EPERM=1** (SELinux)
- المسار محمي، غير قابل للاستخدام من userspace العادي

### 4. /dev/dri/card0  ← **المسار العملي**
- DRM/KMS يعمل! Driver: `sprd` (Spreadtrum)
- VERSION، GET_CAP، GEM_CREATE، PRIME_HANDLE_TO_FD — كلها تنجح
- GEM_CREATE يحجز DUMB buffer، PRIME_HANDLE_TO_FD يصدر **dma-buf fd**
- هذا هو الطريق الحقيقي للذاكرة المشتركة عبر GPU

## الخطوات القابلة لإعادة الاستخدام
1. افتح `/dev/dri/card0` بـ `open(O_RDWR)`
2. `DRM_IOCTL_VERSION` للتحقق من الدرايفر
3. `DRM_IOCTL_GEM_CREATE` مع size لحجز DUMB buffer
4. `DRM_IOCTL_PRIME_HANDLE_TO_FD` لتصدير كـ dma-buf fd
5. استخدم dma-buf fd مع `mmap` أو مرره لعمليات أخرى

## الأجهزة المكتشفة في /dev/
- ion (stub)
- ashmem (جزئي)
- mali0 (محمي SELinux)
- dri/card0 (يعمل - المسار الحقيقي)
- audio_dsp_mem (DSP صوتي)