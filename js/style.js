// const style = document.createElement("style");
// style.textContent = `
// body{
//     background-color:   #eff1f7
// }

// .advanced {
//     margin-top: 124px;
//     margin-left: 165px;
//     margin-right: 165px;
//     margin-bottom: 124px ;

// }
// .statis {
//     text-align: center;
//     font-family: "Poppins";
//     font-weight: 700;
//     font-size: 40px;
//     line-height: 48px;
//     letter-spacing: -1;
// }
// .trackp {
//     text-align: center;
//     font-family: "Poppins"
//     font-weght: 500;
//     font-size: 18px;
//     line-height: 32px;
//     letter-spacing: 0.12px;
//     color: #9E9AA8;

// }
// .asosiy {
//     display: flex;
//     gap: 30px;
//     margin-top: 56px;
// }
// .line{
//   width: 800px;
//   height: 8px;
//   background-color: #2bd0d0;
//   position: absolute;
//   top: 250px;
//   z-index: 0;
// }

// /* div1 */
// .div1 {
//     height: 267px;
//     background-color: white;
//     margin-top: 44px;
//     position: relative;
//     z-index: 1;
//     padding-left: 32px;
//     padding-right: 32px;
// }

// .divimg1 {
//     padding-left: 32px;

// }

// .img1 {
//     width: 88px;
//     height: 88px;
//     background-color: #3a3054;
//     border-radius: 50%;
//     position: relative;
//     top: -44px;
// }

// .img1 img {
//     position: absolute;
//     top: 50%;
//     left: 50%;
//     transform: translate(-50%, -50%);
// }

// .brandh3{
//     margin-top: 33px;
//     padding-left: 32px;
//     font-family: "Poppins";
//     font-weight: 700;
//     font-size: 22px;
//     line-height: 100%;
//     color: #34313D;
// }
// .brandp{
//     margin-top: 12px;
//     padding-left: 32px;
//     padding-right: 32px;\
//     font-family: "Poppins";
//     font-weight: 500;
//     font-size: 15px;
//     line-height: 26px;
//     color: #9E9AA8;
//     padding-bottom:41px;
// }

// /* div2 */
// .div2 {
//     background-color: white;
//     height: 267px;
//     margin-top: 88px;
//     position: relative;
//     z-index: 1;
//     padding-left: 32px;
//     padding-right: 32px;
// }

// .divimg2 {
//     padding-left: 32px;
// }
// .img2 {
//     width: 88px;
//     height: 88px;
//     background-color: #3a3054;
//     border-radius: 50%;
//     position: relative;
//     top: -44px;
// }

// .img2 img {
//     position: absolute;
//     top: 50%;
//     left: 50%;
//     transform: translate(-50%, -50%);
// }
// .detailh3 {
//     margin-top: 33px;
//     padding-left: 32px;
//     font-family: "Poppins";
//     font-weight: 700;
//     font-size: 22px;
//     line-height: 100%;
//     color: #34313D;
// }
// .detailp {
//     margin-top: 12px;
//     padding-left: 32px;
//     padding-right: 32px;\
//     font-family: "Poppins";
//     font-weight: 500;
//     font-size: 15px;
//     line-height: 26px;
//     color: #9E9AA8;
//     padding-bottom:41px;
// }

// /* div3 */
// .div3 {
//     background-color: white;
//   height: 267px;
//   margin-top: 132px;
//   margin-bottom: 120px;
//   font-family: "Poppins";
//   position: relative;
//   z-index: 1;
//   padding-left: 32px;
//   padding-right: 32px;
// }

// .divimg3 {
//     padding-left: 32px;
// }
// .img3 {
//     width: 88px;
//     height: 88px;
//     background-color: #3a3054;
//     border-radius: 50%;
//     position: relative;
//     top: -44px;
// }

// .img3 img {
//     position: absolute;
//     top: 50%;
//     left: 50%;
//     transform: translate(-50%, -50%);
// }
// .fullyh3 {
//     margin-top: 33px;
//     padding-left: 32px;
//     font-family: "Poppins";
//     font-weight: 700;
//     font-size: 22px;
//     line-height: 100%;
//     color: #34313D;
// }

// .fullyp {
//    margin-top: 12px;
//     padding-left: 32px;
//     padding-right: 32px;\
//     font-family: "Poppins";
//     font-weight: 500;
//     font-size: 15px;
//     line-height: 26px;
//     color: #9E9AA8;
//     padding-bottom:41px;
// }

// `;
// document.head.appendChild(style);
document.body.style.backgroundColor = "#eff1f7";

const style = document.createElement("style");
style.textContent = `
.advan { 
  background-color: #eff1f7;
}

body ul, 
body ol, 
body li {
  list-style: none;
  margin: 0;
  padding: 0;
}

.advanced {
  padding-top: 124px;
}

.advanced-menyu {
  display: flex;
  padding-top: 44px;
  justify-content: space-between;
  gap: 30px;
  font-family: "Poppins";
}

.advanced-sta {
  text-align: center;
  font-family: "Poppins";
}

.advanced-sta-h3 {
  font-weight: 700;
  font-size: 40px;
  line-height: 48px;
  letter-spacing: -1;
  color: #34313d;
}

.advanced-sta-p {
  font-weight: 500;
  font-size: 18px;
  line-height: 32px;
  letter-spacing: 0.12px;
  color: #9e9aa8;
}

.section1 {
  height: 267px;
  background-color: white;
  margin-top: 44px;
  position: relative;
  z-index: 1;
  padding-left: 32px;
  padding-right: 32px;
  padding-bottom:41px;
}

.section-h4 {
  color: #34313d;
  font-size:22px;
}

.section-p {
  color: #9e9aa8;
  font-weight: 500;
  font-size: 15px;
  line-height: 26px;
}

.section1-img {
  width: 88px;
  height: 88px;
  background-color: #3a3054;
  border-radius: 50%;
  position: relative;
  top: -44px;
}

.section1-img img {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.advenced-wrap {
  position: relative;
}

.line {
  width: 1200px;
  height: 8px;
  background-color: #2bd0d0;
  position: absolute;
  top: 250px;
  left:40px;
  z-index: 0;
}

.section2 {
  background-color: white;
  height: 267px;
  margin-top: 88px;
  position: relative;
  z-index: 1;
  padding-left: 32px;
  padding-bottom:41px;
  padding-right: 32px;
}

.section2-img {
  width: 88px;
  height: 88px;
  background-color: #3a3054;
  border-radius: 50%;
  position: relative;
  top: -44px;
}

.section2-img img {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.section3 {
  background-color: white;
  height: 267px;
  margin-top: 132px;
  margin-bottom: 120px;
  font-family: "Poppins";
  position: relative;
  z-index: 1;
  padding-left: 32px;
  padding-bottom:41px;
  padding-right: 32px;
}

.section3-img {
  width: 88px;
  height: 88px;
  background-color: #3a3054;
  border-radius: 50%;
  position: relative;
  top: -44px;
}

.section3-img img {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
`;
document.head.appendChild(style);
