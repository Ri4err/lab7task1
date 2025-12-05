  let totalnumber = 320;
  let percent = 15;
    function percentage(totalnumber,percent)
    {
        return (totalnumber*percent)/100;
    }
    console.log ("Задание 1\nРезультат: ",percentage(totalnumber,percent));

    const str="это не так уж и тяжело и я про вебдизайн";
    const substr="вебдизайн";
    function contains(str,substr)
    {
      return str.includes(substr);
    }
  console.log("Задание 2\nРезультат: ", contains(str,substr));

  let a=true;
  let b=false;
  function xor(a,b)
  {
    return (a||b) && !(a&&b);
  }
  console.log("Задание 3\nРезультат: ", xor(a,b));
  
  const obj ={count: 2, number: 32, name:"Лабораторная 7 Задание 4"};
  function getkeys(obj)
  {
    return Object.keys(obj);
  }
   console.log("Задание 4\nРезультат: ", getkeys(obj));

   const ar=[10,20,30,40,50,60,70,80,90];
   function getlength(ar)
   {
    return ar.length;
   }
    console.log("Задание 5\nКол-во элементов: ", getlength(ar));
  
  const ar2=[21,453,52,67,89];
  function sumarray(ar2)
  {
    let sum =0;
    for(let i=0;i<ar2.length;i++)
    {
      sum=sum+ar2[i];
    }
    return sum;
  }
  console.log("Задание 6\nСумма всех элементов: ", sumarray(ar2));

  const arraywords=["вебдизайн","академия","управление"];
  function getfirstletters(arraywords)
  {
    return arraywords.map(str=>str[0]);
  }
  console.log("Задание 7\nПервые буквы: ", getfirstletters(arraywords));

  //допы

  const num1=20;
  const num2=34;
  const num3=15;
  function sumthree(num1,num2, num3)
  {
    let sum=0;
    return sum=sum+num1+num2+num3;
  }
  console.log("Задание 1.1\nСумма трех чисел: ", sumthree(num1,num2,num3));

  const numneg=-2;
  function isnegative(numneg)
  {
    if (numneg<0)
    {
      return true;
    }
    else
    {
      return false;
    }
  }
  console.log("Задание 1.2\nЧисло отрицательое: ", isnegative(numneg));

  function multiply(num1, num3)
  {
    let proizv=1;
    return proizv=proizv*num1*num3;
  }
  console.log("Задание 1.3\nПроизведение = ", multiply(num1,num3));

  const flo= 3.4;
  function isinteger(flo)
  {
    if (flo % 0)
    {
      return true;
    }
    else
    {
      return false;
    }
  }
  console.log("Задание 1.4\nЧисло целое: ", isinteger(flo));

  function lastchar(substr)
  {
    return substr[substr.length-1];
  }
  console.log("Задание 2.1\nПоследний символ: ",lastchar(substr));

  const str2="ПРИВЕТ";
  function tolower(str2)
  {
    return str2.toLowerCase();
  }
  console.log("Задание 2.2\nИзмененный регистр: ",tolower(str2));

  function repeattwice(str2)
  {
    let repeat;
    return repeat=str2+str2;
  }
  console.log("Задание 2.4\nИзмененный регистр: ",repeattwice(str2));

  let string=" строка с пробелами ";
  function trimspaces(string)
  {
    return string.trim();
  }
  console.log("Задание 2.5\nСтрока без пробелов: ",trimspaces(string));

  function andnot(a,b)
  {
    if (b!=a)
    {
      return true;
    }
    else
    {
      return false;
    }
  }
  console.log("Задание 3.1\nРезультат: ", andnot(a,b));

  const a1=23;
  function istrue(a1)
  {
    if (a1===true||a1===false)
    {
      return true;
    }
    else
    {
      return false;
    }
  }
  console.log("Задание 3.2\nРезультат: ", istrue(a1));

  function issame(a,b)
  {
    if(a==b)
    {
      return true;
    }
    else
    {
      return false;
    }
  }
  console.log("Задание 3.3\nРезультат: ",issame(a,b));

  const a3=false;
  function toggle(a3)
  {
    if(a3==true)
    {
      return false;
    }
    else
    {
      return true;
    }
  }
  console.log("Задание 3.5\nРезультат: ",toggle(a3));