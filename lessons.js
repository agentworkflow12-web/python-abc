// Python ABC — Level 1 content.
// Rule: Roman Urdu narration, English code. One concept per lesson.

export const LESSONS = [
  {
    id: 'l1',
    level: 1,
    n: 1,
    title: 'Computer se baat kaise karte hain',
    sub: 'Input, kaam, output',
    story:
      'Socho aap ammi ko bolte hain "chai bana do". Aap ne unhein kuch diya (paani, patti), unhone kaam kiya, aur cup mil gaya. Computer bhi bilkul aisa hi hai. Aap kuch dete hain, woh kaam karta hai, aur jawab deta hai.',
    steps: [
      'Input: jo aap computer ko dete hain. Jaise naam likhna ya button dabana.',
      'Process: computer andar se kaam karta hai. Aap ko nazar nahi aata.',
      'Output: jo computer aap ko wapas deta hai. Jaise screen par jawab.',
    ],
    diagram: 'flow',
    code: `print("Assalam o alaikum")`,
    output: 'Assalam o alaikum',
    explain:
      'print ka matlab hai "screen par dikhao". Jo bhi bracket ke andar quotes mein likhein, woh screen par aayega. Yeh aap ka pehla output hai.',
    mistakes: [
      'print likhne ke baad bracket () bhool jana.',
      'Quotes " " bhool jana. Bina quotes ke Python samajhta hai ke yeh koi naam hai, text nahi.',
    ],
    exercises: [
      'Apna naam print karo.',
      'Apni city ka naam print karo.',
      'Do alag print lines likho: pehli mein "Python", doosri mein "ABC".',
    ],
    quiz: [
      {
        q: 'Input kya hota hai?',
        options: ['Jo computer aap ko deta hai', 'Jo aap computer ko dete hain', 'Computer ka naam'],
        answer: 1,
      },
      {
        q: 'print() ka kaam kya hai?',
        options: ['Screen par dikhana', 'Delete karna', 'Number banana'],
        answer: 0,
      },
      {
        q: 'Text likhte waqt kya zaroori hai?',
        options: ['Bracket', 'Quotes', 'Kuch bhi nahi'],
        answer: 1,
      },
    ],
  },
  {
    id: 'l2',
    level: 1,
    n: 2,
    title: 'Variable: aik dabba jis mein cheez rakhte hain',
    sub: 'Naam rakhna seekhein',
    story:
      'Ghar mein dabbe hote hain. Aik par "cheeni" likha hota hai, us mein cheeni hoti hai. Kal aap us dabbe mein namak rakh dein, to dabba wahi rahega magar andar ki cheez badal jayegi. Variable bilkul yeh dabba hai.',
    steps: [
      'Variable ka aik naam hota hai. Jaise shakkar, umar, naam.',
      'Us ke andar aik value hoti hai. Jaise 5, 12, "Ali".',
      'Jab chahein us value ko nikaal kar use kar sakte hain.',
    ],
    diagram: 'box',
    code: `umar = 12
print(umar)
umar = 13
print(umar)`,
    output: '12\n13',
    explain:
      'Pehle dabbe "umar" mein 12 rakha. print ne 12 dikhaya. Phir usi dabbe mein 13 rakh diya, is liye doosri dafa 13 aaya. Dabba wahi hai, andar ki cheez badal gayi.',
    mistakes: [
      'Barabar ka nishan = ka matlab maths wala "barabar" nahi. Iska matlab hai "is dabbe mein yeh rakho".',
      'Naam ke shuru mein number nahi aa sakta. 2umar galat hai, umar2 theek hai.',
    ],
    exercises: [
      'apna_shehar naam ka variable banao aur us mein apne shehar ka naam rakho, phir print karo.',
      'a = 5 likho, phir a = 50 likho, phir print karo. Kya aaya?',
      'do variable banao: naam aur umar. Dono print karo.',
    ],
    quiz: [
      {
        q: 'Variable kya hai?',
        options: ['Aik dabba jis mein value rehti hai', 'Aik number', 'Aik galti'],
        answer: 0,
      },
      {
        q: 'x = 5 ka matlab kya hai?',
        options: ['x barabar hai 5 ke', 'x dabbe mein 5 rakho', '5 ko delete karo'],
        answer: 1,
      },
      {
        q: 'Konsa naam galat hai?',
        options: ['umar', 'umar2', '2umar'],
        answer: 2,
      },
    ],
  },
  {
    id: 'l3',
    level: 1,
    n: 3,
    title: 'Numbers aur maths',
    sub: 'Jama, tafreeq, zarb, taqseem',
    story:
      'Python aik chhota calculator bhi hai. Jo kaam aap calculator par karte hain, wohi yahan likh kar kar sakte hain, magar bohat tez aur bina thake.',
    steps: [
      '+ jama karta hai. 2 + 3 = 5',
      '- tafreeq karta hai. 7 - 2 = 5',
      '* zarb deta hai. 2 * 3 = 6',
      '/ taqseem karta hai. 10 / 2 = 5.0',
    ],
    diagram: 'math',
    code: `a = 10
b = 3
print(a + b)
print(a - b)
print(a * b)
print(a / b)`,
    output: '13\n7\n30\n3.3333333333333335',
    explain:
      'Taqseem ka jawab hamesha decimal mein aata hai, is liye 10 / 3 ka jawab 3.33... aaya. Agar poora number chahiye to // likhein, to 10 // 3 = 3 aayega.',
    mistakes: [
      'Zarb ke liye x nahi, * likhna hota hai.',
      'Decimal ke liye comma nahi, dot likhte hain. 3.5 theek hai, 3,5 galat.',
    ],
    exercises: [
      'apni umar ko 2 se zarb karke print karo.',
      '100 ko 7 se taqseem karke print karo.',
      'do numbers ka variable banao aur chaaron amal print karo.',
    ],
    quiz: [
      {
        q: 'Zarb ka nishan kya hai?',
        options: ['x', '*', '#'],
        answer: 1,
      },
      {
        q: '10 // 3 ka jawab kya hoga?',
        options: ['3.33', '3', '13'],
        answer: 1,
      },
      {
        q: 'Decimal kaise likhte hain?',
        options: ['3,5', '3.5', '3 5'],
        answer: 1,
      },
    ],
  },
  {
    id: 'l4',
    level: 1,
    n: 4,
    title: 'Text jorna',
    sub: 'Strings ko jodna',
    story:
      'Do tukron ko jod kar aik lamb line banani ho to kya karte hain? Python mein bhi text ke tukre jod sakte hain. Isay string kehte hain, aur jorne ke liye + lagate hain.',
    steps: [
      'Text hamesha quotes ke andar hota hai.',
      '+ se do text jure jaate hain.',
      'Beech mein khali jagah khud add karni hoti hai.',
    ],
    diagram: 'join',
    code: `pehla = "Mera naam"
doosra = "Ali hai"
print(pehla + " " + doosra)`,
    output: 'Mera naam Ali hai',
    explain:
      'Dono tukron ke beech " " (aik khali jagah) jodi, warna "Mera naamAli hai" ban jata. Text aur number ko + se jodna galat hai, us ke liye baad mein seekhein ge.',
    mistakes: [
      'Khali jagah bhool jana, to lafz chipak jate hain.',
      'Text aur number ko + se jodna. "Umar: " + 12 galat hai.',
    ],
    exercises: [
      'apna pehla aur aakhri naam alag variables mein rakho, phir jod kar print karo.',
      '"Python" aur "ABC" ko jod kar print karo, beech mein dash rakhein.',
      'aik variable mein apni pasand ka khaana rakho, phir "Mujhe pasand hai" ke saath jod kar print karo.',
    ],
    quiz: [
      {
        q: 'Text ko kya kehte hain?',
        options: ['Number', 'String', 'Variable'],
        answer: 1,
      },
      {
        q: 'Do text jorne ke liye kya lagta hai?',
        options: ['+', '-', '*'],
        answer: 0,
      },
      {
        q: '"Ali" + "Khan" ka jawab kya aayega?',
        options: ['Ali Khan', 'AliKhan', 'Galti'],
        answer: 1,
      },
    ],
  },
  {
    id: 'l5',
    level: 1,
    n: 5,
    title: 'User se poochna',
    sub: 'input() ka jaadu',
    story:
      'Ab tak program sirf bolta tha. Ab usay sunna bhi sikhate hain. input() se program aap se sawal poochta hai aur aap ka jawab le leta hai.',
    steps: [
      'input("sawal") screen par sawal likhta hai.',
      'Jo aap likhte hain, woh program le leta hai.',
      'Us jawab ko variable mein rakhna zaroori hai, warna woh kho jata hai.',
    ],
    diagram: 'ask',
    code: `naam = input("Aap ka naam kya hai? ")
print("Assalam o alaikum " + naam)`,
    output: '(aap likhein: Ali)\nAssalam o alaikum Ali',
    explain:
      'input hamesha text deta hai. Agar aap ne 12 likha, to woh "12" hai, number 12 nahi. Number chahiye to int() use karte hain, woh agla lesson hai.',
    mistakes: [
      'input ka jawab variable mein na rakhna.',
      'input se aaya hua number samajh kar us par maths karna.',
    ],
    exercises: [
      'user se uska shehar pooch kar "Aap <shehar> se hain" print karo.',
      'user se do lafz pooch kar dono ko jod kar print karo.',
      'user se naam pooch kar usay 3 dafa print karo.',
    ],
    quiz: [
      {
        q: 'input() kya karta hai?',
        options: ['Screen par likhta hai', 'User se jawab leta hai', 'Number jama karta hai'],
        answer: 1,
      },
      {
        q: 'input() hamesha kya deta hai?',
        options: ['Number', 'Text', 'Galti'],
        answer: 1,
      },
      {
        q: 'Jawab ko kahan rakhte hain?',
        options: ['Variable mein', 'Bracket mein', 'Quotes mein'],
        answer: 0,
      },
    ],
  },
  {
    id: 'l6',
    level: 1,
    n: 6,
    title: 'Text ko number banana',
    sub: 'int() aur float()',
    story:
      'input() se jo milta hai woh text hota hai. "12" par maths nahi kar sakte. Usay pehle asli number banana parta hai, jaise dabbe se cheez nikaal kar usay theek jagah rakhna.',
    steps: [
      'int("12") text ko poore number 12 mein badal deta hai.',
      'float("3.5") decimal number banata hai.',
      'str(12) number ko wapas text banata hai.',
    ],
    diagram: 'convert',
    code: `umar_text = input("Aap ki umar? ")
umar = int(umar_text)
print(umar + 1)`,
    output: '(aap likhein: 12)\n13',
    explain:
      'Agar int() na lagate to "12" + 1 par Python galti deta, kyunke text aur number jama nahi hote. int() ne usay asli 12 bana diya, phir 1 jama hua.',
    mistakes: [
      'int() bhool jana, phir galti ka samajh na aana.',
      'int("Ali") likhna. Yeh galti dega kyunke Ali number nahi.',
    ],
    exercises: [
      'user se umar pooch kar usay 10 saal barha kar print karo.',
      'user se do numbers pooch kar dono ka jama print karo.',
      'user se janam saal pooch kar us ki umar 2026 mein nikaalo.',
    ],
    quiz: [
      {
        q: 'Text ko number banane ke liye kya use karte hain?',
        options: ['str()', 'int()', 'print()'],
        answer: 1,
      },
      {
        q: 'int("Ali") ka kya hoga?',
        options: ['0 aayega', 'Galti aayegi', 'Ali aayega'],
        answer: 1,
      },
      {
        q: 'Decimal ke liye kya use karte hain?',
        options: ['float()', 'int()', 'text()'],
        answer: 0,
      },
    ],
  },
  {
    id: 'l7',
    level: 1,
    n: 7,
    title: 'Ghalti se dosti',
    sub: 'Error ka message padhna',
    story:
      'Ghalti hona buri baat nahi. Bure programmer woh hain jo ghalti ka message na padhein. Python ghalti par aap ko bilkul batata hai ke masla kahan hai aur kis line mein.',
    steps: [
      'Error ka pehla hissa batata hai ghalti ki qism. Jaise SyntaxError.',
      'Aakhri line batati hai kis line number par masla hai.',
      'Message ko padho, woh aksar seedha bata deta hai kya galat hai.',
    ],
    diagram: 'error',
    code: `print("Salam"
# is line mein aakhri bracket band nahi hua`,
    output: 'SyntaxError: \'(\' was never closed',
    explain:
      'Python ne saaf bataya: bracket kabhi band nahi hua. Ab aap ko sirf aakhri ) lagana hai. Error dushman nahi, ustad hai.',
    mistakes: [
      'Error ko dekhe baghair dobara wohi code chalana.',
      'Sirf aakhri line padhna aur pehli line ka message chhor dena.',
    ],
    exercises: [
      'jaan boojh kar aik bracket hata kar code chalao aur error padho.',
      'quotes bhool kar error laao aur message padho.',
      'error ko theek karke dobara chalao.',
    ],
    quiz: [
      {
        q: 'Error aane par sab se pehla kaam kya hai?',
        options: ['Ghabrana', 'Message padhna', 'Computer band karna'],
        answer: 1,
      },
      {
        q: 'SyntaxError ka matlab kya hai?',
        options: ['Likhne ka tareeqa galat hai', 'Internet nahi hai', 'Number bara hai'],
        answer: 0,
      },
      {
        q: 'Error ka message kis line ka batata hai?',
        options: ['Pehli line', 'Jahan masla hai', 'Aakhri line hamesha'],
        answer: 1,
      },
    ],
  },
  {
    id: 'l8',
    level: 1,
    n: 8,
    title: 'Faisla karna: if',
    sub: 'Agar aisa ho to yeh karo',
    story:
      'Subah aap dekhte hain baarish ho rahi hai to chhatri lete hain, warna nahi. Yeh faisla hai. Python mein if se program ko faisla karna sikhate hain.',
    steps: [
      'if ke baad shart likhte hain, phir colon :',
      'Agli line thori andar (indent) likhte hain. Yeh zaroori hai.',
      'Agar shart sach ho to andar wali line chalti hai, warna chhoot jati hai.',
    ],
    diagram: 'if',
    code: `umar = 18
if umar >= 18:
    print("Aap baray hain")`,
    output: 'Aap baray hain',
    explain:
      '>= ka matlab hai "barabar ya bara". Umar 18 hai aur shart 18 ya us se bara maangti hai, is liye sach hui aur print chala. Indent 4 khali jagah ka hota hai.',
    mistakes: [
      'Colon : bhool jana.',
      'Indent na dena. Python ko indentation se pata chalta hai ke kya if ke andar hai.',
    ],
    exercises: [
      'aik number banao aur agar woh 100 se bara ho to "Bara hai" print karo.',
      'user se umar pooch kar agar 13 se kam ho to "Bacha" print karo.',
      'user se naam pooch kar agar "Ali" ho to "Khush aamdeed Ali" print karo.',
    ],
    quiz: [
      {
        q: 'if ke baad kya lagta hai?',
        options: [':', ';', '?'],
        answer: 0,
      },
      {
        q: 'Andar ki line kaise likhte hain?',
        options: ['Indent kar ke', 'Bina indent', 'Quotes mein'],
        answer: 0,
      },
      {
        q: '>= ka matlab kya hai?',
        options: ['Bara hai', 'Barabar ya bara', 'Chhota'],
        answer: 1,
      },
    ],
  },
  {
    id: 'l9',
    level: 1,
    n: 9,
    title: 'Do raste: if aur else',
    sub: 'Warna yeh karo',
    story:
      'Agar baarish ho to chhatri, warna dhoop ki topi. Do raste, dono mein se aik hamesha chalta hai. else us doosre raste ke liye hota hai.',
    steps: [
      'if wali shart sach ho to pehla kaam hota hai.',
      'Jab shart jhoot ho to else wala kaam hota hai.',
      'else ke saath koi shart nahi likhte, sirf else:',
    ],
    diagram: 'ifelse',
    code: `umar = 12
if umar >= 18:
    print("Bara")
else:
    print("Chhota")`,
    output: 'Chhota',
    explain:
      'Umar 12 hai jo 18 se chhoti hai, is liye if jhoot hui aur else wali line chali. Dono mein se sirf aik hi chalta hai, kabhi dono nahi.',
    mistakes: [
      'else ke saath bhi shart likhna. else: bas itna hi.',
      'else ko if ke barabar indent par na likhna.',
    ],
    exercises: [
      'user se number pooch kar batayein woh even hai ya odd.',
      'user se umar pooch kar 18 se kam par "Bacha" aur warna "Bara" print karo.',
      'user se password pooch kar sahi par "Khush aamdeed" warna "Ghalat" print karo.',
    ],
    quiz: [
      {
        q: 'else kab chalta hai?',
        options: ['Jab if sach ho', 'Jab if jhoot ho', 'Hamesha'],
        answer: 1,
      },
      {
        q: 'else ke saath shart likhte hain?',
        options: ['Haan', 'Nahi', 'Kabhi kabhi'],
        answer: 1,
      },
      {
        q: 'if aur else mein se kitne chalte hain?',
        options: ['Dono', 'Sirf aik', 'Koi nahi'],
        answer: 1,
      },
    ],
  },
  {
    id: 'l10',
    level: 1,
    n: 10,
    title: 'Chhota project: umar calculator',
    sub: 'Jo seekha, sab jod lein',
    story:
      'Ab tak jo kuch seekha, us se aik asli chhota program banate hain. Yeh aap ka pehla project hai. Chhota hai magar poora hai: input, hisab, faisla aur output.',
    steps: [
      'User se janam saal poochein.',
      'Text ko number banayein.',
      '2026 se tafreeq karke umar nikaalein.',
      'Agar 18 se kam ho to batao bacha hai, warna bara hai.',
    ],
    diagram: 'project',
    code: `saal_text = input("Janam saal? ")
saal = int(saal_text)
umar = 2026 - saal
print("Aap ki umar " + str(umar) + " saal hai")
if umar < 18:
    print("Aap bache hain")
else:
    print("Aap baray hain")`,
    output: '(aap likhein: 2010)\nAap ki umar 16 saal hai\nAap bache hain',
    explain:
      'str(umar) ne number ko wapas text banaya taake + se jod sakein. Yeh wohi cheez hai jo lesson 6 mein ulti taraf se seekhi thi. Ab aap ke paas aik chalta hua program hai.',
    mistakes: [
      'str() bhool jana, to text aur number jorne par galti aayegi.',
      'int() bhool jana, to 2026 - "2010" par galti aayegi.',
    ],
    exercises: [
      'isi program mein yeh add karo ke agar umar 60 se zyada ho to "Senior" bhi print ho.',
      'program ko badlo ke woh 2030 ke liye umar bataye.',
      'aik naya program banao jo do numbers pooch kar bara number bataye.',
    ],
    quiz: [
      {
        q: 'Number ko text banane ke liye kya use kiya?',
        options: ['int()', 'str()', 'float()'],
        answer: 1,
      },
      {
        q: 'Is project mein input kitni dafa liya?',
        options: ['Aik', 'Do', 'Teen'],
        answer: 0,
      },
      {
        q: 'if ke andar kaam kab hota hai?',
        options: ['Shart sach ho to', 'Shart jhoot ho to', 'Hamesha'],
        answer: 0,
      },
    ],
  },
];
