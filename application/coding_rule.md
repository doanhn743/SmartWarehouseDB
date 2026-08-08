# Ứng dụng IONIC - Angular framwork

# 🧩 TIÊU CHUẨN BEM + SASS + GOOGLE TYPESCRIPT STYLE

**Bản tổng hợp đầy đủ -- chi tiết -- chuẩn nhất cho dự án Frontend hiện
đại**

## 1. 🎯 TIÊU CHUẨN BEM (Block -- Element -- Modifier)

### 1.1. BEM là gì?

BEM là quy tắc đặt tên class giúp: - Code rõ ràng, dễ đọc - Không xung
đột CSS - UI tách biệt theo khối - Dễ maintain, mở rộng

Cấu trúc: - **Block**: thành phần độc lập - **Element**: phần tử trong
block - **Modifier**: trạng thái / biến thể

------------------------------------------------------------------------

### 1.2. Cú pháp BEM

#### ✔ Block

``` css
.card
.header
.button
```

#### ✔ Element

    block__element

Ví dụ:

``` css
.card__title
.card__image
.card__content
```

#### ✔ Modifier

    block--modifier
    block__element--modifier

Ví dụ:

``` css
.button--primary
.card--highlight
.card__title--large
```

------------------------------------------------------------------------

### 1.3. Quy tắc quan trọng của BEM

  Quy tắc                        Mô tả
  ------------------------------ --------------------------------------
  Không dùng ID                  Chỉ dùng class
  Element phải thuộc block       Không dùng `__` mà không có block
  Modifier không đứng một mình   `button--primary` phải kèm `.button`
  Class rõ nghĩa                 Không viết tắt mơ hồ
  Không lồng selector phức tạp   Tránh `.card .title .icon`
  Block độc lập                  Không phụ thuộc CSS bên ngoài

------------------------------------------------------------------------

### 1.4. Ví dụ BEM chuẩn

#### HTML

``` html
<div class="card card--highlight">
  <img class="card__image" src="img.jpg" />

  <h3 class="card__title card__title--big">Tiêu đề</h3>

  <p class="card__description">Mô tả nội dung</p>

  <button class="button button--primary card__button">
    Đọc thêm
  </button>
</div>
```

#### CSS

``` css
.card {}
.card__image {}
.card__title {}
.card--highlight {}
.card__title--big {}
```

------------------------------------------------------------------------

## 2. 🎯 TIÊU CHUẨN SASS (sass-lang.com)

### 2.1. Nên dùng SCSS thay vì SASS

Vì: - Giống CSS 100% - Tối ưu công cụ build - Dễ đọc hơn

------------------------------------------------------------------------

### 2.2. Biến (Variables)

``` scss
$primary: #4a90e2;
$spacing: 12px;

.button {
  color: $primary;
  padding: $spacing;
}
```

------------------------------------------------------------------------

### 2.3. Nesting (lồng selector) -- KHÔNG quá 3 cấp

✔ Tốt:

``` scss
.card {
  &__title {
    font-size: 20px;
  }
}
```

❌ Xấu:

``` scss
.page {
  .header {
    .menu {
      .item {
        .icon {
          color: red; // quá sâu
        }
      }
    }
  }
}
```

------------------------------------------------------------------------

### 2.4. Mixin

``` scss
@mixin center {
  display: flex;
  justify-content: center;
  align-items: center;
}

.box {
  @include center;
}
```

------------------------------------------------------------------------

### 2.5. Function

``` scss
@function pxToRem($px) {
  @return $px / 16 * 1rem;
}

.title {
  font-size: pxToRem(20);
}
```

------------------------------------------------------------------------

### 2.6. Hạn chế sử dụng @extend

``` scss
%btn {
  padding: 10px;
}

.button {
  @extend %btn;  // dùng cẩn thận
}
```

------------------------------------------------------------------------

### 2.7. Module chuẩn mới: `@use` và `@forward`

#### @use

``` scss
@use "variables";

.title {
  color: variables.$primary;
}
```

#### @forward

``` scss
// theme.scss
$primary: blue;

// index.scss
@forward "theme";
```

------------------------------------------------------------------------

### 2.8. Cấu trúc thư mục 7-1 (chuẩn quốc tế)

    sass/
    ├── abstracts/
    ├── base/
    ├── components/
    ├── layout/
    ├── pages/
    ├── themes/
    ├── vendors/
    └── main.scss

------------------------------------------------------------------------

### 2.9. Kết hợp SASS + BEM

``` scss
.card {
  padding: 20px;

  &__title {
    font-size: 20px;
  }

  &--highlight {
    border: 2px solid orange;
  }
}
```

------------------------------------------------------------------------

## 3. 🎯 GOOGLE TYPESCRIPT STYLE GUIDE

### 3.1. Tên biến & hàm → camelCase

``` ts
let userName = "";
function getUser() {}
```

------------------------------------------------------------------------

### 3.2. Tên class/interface/enum → PascalCase

``` ts
class UserProfile {}
interface UserData {}
enum RoleType {}
```

❌ Interface không dùng tiền tố `I`:

``` ts
interface IUser {} 
interface User {}  
```

------------------------------------------------------------------------

### 3.3. Tên file → snake_case

``` txt
user_service.ts
auth_controller.ts
```

------------------------------------------------------------------------

### 3.4. Không dùng `any`

✔ Thay bằng:

``` ts
unknown
Record<string, unknown>
```

------------------------------------------------------------------------

### 3.5. interface vs type

  Dùng interface     Dùng type
  ------------------ ---------------
  object shape       union
  class implements   tuple
  reusable structs   function type

------------------------------------------------------------------------

### 3.6. Không dùng default export

``` ts
export class User {}
export function getUser() {}
```

------------------------------------------------------------------------

### 3.7. Return type phải rõ ràng

``` ts
function load(): Promise<void> {
  return Promise.resolve();
}
```

------------------------------------------------------------------------

### 3.8. Access modifier luôn rõ

``` ts
class User {
  public id: number;
  private name: string;
}
```

------------------------------------------------------------------------

### 3.9. Không dùng var

Chỉ dùng:

``` ts
let
const
```

------------------------------------------------------------------------

### 3.10. Union type thay Enum

``` ts
type Color = 'red' | 'blue';
```

------------------------------------------------------------------------

### 3.11. Arrow function

``` ts
const sum = (a: number, b: number): number => a + b;
```

------------------------------------------------------------------------

### 3.12. Optional chaining

``` ts
user?.name;
value ?? "default";
```

------------------------------------------------------------------------

### 3.13. Strict mode

``` json
{
  "compilerOptions": {
    "strict": true
  }
}
```

------------------------------------------------------------------------

# 🎉 HOÀN TẤT