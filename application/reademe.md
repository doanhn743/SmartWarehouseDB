
>> Laptop và điẹn thoại dùng chung wifi (Bắt Buộc nếu không là ko chạy đc!!!!!!!!!!!!!!)
>> IP : Là IPV4: 
>> Setup
{"barcode": 8930000001}
// để dùng đc http://
> thêm network_security_config.xml // Path: main/res/xml
`
<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
    <base-config cleartextTrafficPermitted="true" />
</network-security-config>
`

> Add Capacitor.config.ts
const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'zenQRstore',
  webDir: 'www',
  server: {
    androidScheme: 'http',
    cleartext: true
  }
};