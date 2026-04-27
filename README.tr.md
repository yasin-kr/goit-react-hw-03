# goit-react-hw-03

English version: [README.md](README.md)

## Proje Özeti

Bu proje, GoIT React modülünün üçüncü ödevi için hazırlanmıştır. React ve Vite ile geliştirilmiş küçük bir telefon rehberi uygulamasıdır.

Uygulamada kullanıcılar kişi ekleyebilir, kişileri isme göre arayabilir, kayıtlı kişileri silebilir ve sayfa yenilendikten sonra kişi listesini localStorage sayesinde koruyabilir.

## Özellikler

- React bileşen yapısı
- Kişi state'inin kök App bileşeninde tutulması
- Formik ile kişi ekleme formu
- Yup ile form doğrulama
- nanoid ile yeni kişi ID'si oluşturma
- Büyük/küçük harfe duyarsız kişi arama
- Kişi silme işlevi
- localStorage ile kalıcı kayıt
- CSS Modules ile bileşene özel stillendirme
- Responsive kişi kartı yapısı

## Kullanılan Teknolojiler

- React
- Vite
- JavaScript (ES6+)
- Formik
- Yup
- nanoid
- React Icons
- CSS Modules
- modern-normalize
- ESLint

## Proje Yapısı

```txt
src/
  components/
    App/
    ContactForm/
    SearchBox/
    ContactList/
    Contact/
  index.css
  main.jsx
```

## Bileşenler

## App

Kişi listesini ve arama değerini tutar. Kişi ekleme, kişi silme, filtreleme ve kişi listesini localStorage ile senkronize etme işlemleri burada yapılır.

## ContactForm

Yeni kişi eklemek için kullanılan Formik formunu içerir. Form gönderilmeden önce name ve number alanları Yup ile doğrulanır.

## SearchBox

Kişileri isme göre filtrelemek için kullanılan kontrollü input alanını içerir.

## ContactList

Filtrelenmiş kişi dizisini alır ve kişi öğelerini listeler.

## Contact

Tek bir kişinin adını, numarasını, ikonlarını ve Delete butonunu gösterir.

## Pratik Edilen Konular

Bu ödevde aşağıdaki React konuları üzerinde çalışıldı:

- arayüzü yeniden kullanılabilir bileşenlere ayırma
- state'i App bileşenine taşıma
- props ile veri ve fonksiyon aktarma
- kontrollü input kullanımı
- listeleri stable key ile render etme
- kullanıcı girdisine göre array filtreleme
- Formik ile form oluşturma
- Yup ile validation ekleme
- useEffect ve localStorage kullanımı
- CSS Modules ile stil organizasyonu

## Kalıcı Kayıt

Kişiler localStorage içinde saklanır. Bu sayede sayfa yenilendiğinde kayıtlı kişi listesi korunur. Eğer kayıtlı liste yoksa uygulama varsayılan kişilerle başlar.

## Yerelde Çalıştırma

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Teslim Kontrol Listesi

- Vite projesi oluşturuldu
- Gerekli bileşenler oluşturuldu
- Kişiler App state'inde tutuluyor
- Kişi listesi ContactList ve Contact ile render ediliyor
- SearchBox kontrollü input olarak hazırlandı
- Büyük/küçük harfe duyarsız filtreleme eklendi
- ContactForm Formik ile oluşturuldu
- Yup validation eklendi
- Yeni kişiler id, name ve number ile ekleniyor
- Kişi silme işlevi eklendi
- Kişiler localStorage ile saklanıyor
- CSS Modules ile stillendirme yapıldı
- Proje hatasız build alıyor

## Hazırlayan

GoIT React modülü ödev teslimi için hazırlanmıştır.
