// Without helper methods
var sableBusinessCard = vCard.create(vCard.Version.THREE);
const emergencyNumber = "07513106451";
sableBusinessCard.add(vCard.Entry.NAME, "Cunning;Nicola;;");
sableBusinessCard.add(vCard.Entry.FORMATTEDNAME, "Nicola Cunning");
sableBusinessCard.add(vCard.Entry.TITLE, "Student Support Area Co-ordinator");
sableBusinessCard.add(vCard.Entry.PHONE, "07483977109", vCard.Type.MAIN);
sableBusinessCard.add(vCard.Entry.PHONE, "02077595406", vCard.Type.WORK);
sableBusinessCard.add(vCard.Entry.PHONE, emergencyNumber, vCard.Type.CELL);
sableBusinessCard.add(vCard.Entry.NOTE, "Emergency: " + emergencyNumber);
sableBusinessCard.add(vCard.Entry.PROFILE, "https://www.sableinternational.com/images/default-source/mailer-images/staff-portraits/Nicola-Cunnings-pp.jpg");
sableBusinessCard.add(vCard.Entry.EMAIL, "Nicola.Cunning@sableinternational.com", vCard.Type.MAIN);
sableBusinessCard.add(vCard.Entry.EMAIL, "guardians@sableinternational.com", vCard.Type.WORK);
sableBusinessCard.add(vCard.Entry.ORGANIZATION, "Sable Guardians - Sable International");
sableBusinessCard.add(vCard.Entry.ADDRESS, ";;5th Floor, 18 St. Swithin's Lane, London, EC4N 8AD, United Kingdom", vCard.Type.WORK);
sableBusinessCard.add(vCard.Entry.URL, "https://www.sableinternational.com/sable-guardians");
var link = sableBusinessCard; // use parameter true to force download

const getBase64FromUrl = async (url) => {
  const data = await fetch(url);
  const blob = await data.blob();
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    reader.onloadend = () => {
      const base64data = reader.result;
      str = base64data.substring(22);
      resolve(str);
      return str;
    };
  });
};

async function getContactDetails() {
  const response = await getBase64FromUrl(link.PROFILE[0].value);
  const vcardBusiness = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "FN:" + link.FN[0].value,
    "N:" + link.N[0].value,
    "ORG:" + link.ORG[0].value,
    "PHOTO;ENCODING=b;TYPE=JPEG:" + response,
    "TITLE:" + link.TITLE[0].value,
    "EMAIL;TYPE=main:" + link.EMAIL[0].value,
    "EMAIL;TYPE=work:" + link.EMAIL[1].value,
    "ADR;TYPE=work:" + link.ADR[0].value,
    "TEL;TYPE=main:" + link.TEL[0].value,
    "TEL;TYPE=work:" + link.TEL[1].value,
    "TEL;TYPE=cell:" + emergencyNumber,
    "NOTE:Emergency: " + emergencyNumber,
    "URL:" + link.URL[0].value,
    "END:VCARD",
  ].join("\r\n");

  const blob = new Blob([vcardBusiness], { type: "text/vcard" });

  // Function to redirect the user to the next browser if the feature is not supported
  // function redirectToNextBrowser() {
  //   // Replace the URL with the URL of the website promoting the next browser
  //   //alert("Custom button was clicked!");
  //   //window.location.href = "https://www.sableinternational.com/sable-guardians";
  // }

  if (window.navigator.msSaveOrOpenBlob) {
    // For IE and Edge support
    //redirectToNextBrowser();
  } else {
    // For other browsers
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    //console.log(a.href);
    a.download = `${link.FN[0].value}.vcf`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }
  //redirectToNextBrowser()
}

getContactDetails();
