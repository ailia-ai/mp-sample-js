var faceFiles = ["face0.bin", "face1.bin", "face2.bin", "face3.bin", "face4.bin", "face5.bin", "face6.bin", "face7.bin", "face8.bin"];
// 実写系アバター向けの髪は items/hair、アニメ調アバター向けの髪は
// items/hair_anime に置き、いずれも連番は 0 始まり。
// currentFaceIsPhoto に応じて onHairChange で使い分ける。
var hairDirs = ["hair0.bin", "hair1.bin", "hair2.bin", "hair3.bin", "hair4.bin"];
var animeHairDirs = ["hair0.bin", "hair1.bin"];
var voiceFiles = ["voice0", "voice1"];
var cosmeCheeks = ["000","001","002","003","004","005"];
var cosmeEyes = ["000","001","002","003","004","005"];
var cosmeLips = ["000","001","002","003","004"];
// 実写系アバター向けの髭は items/beard、アニメ調アバター向けの髭は
// items/beard_anime に置き、いずれも連番は 0 始まり。
// currentFaceIsPhoto に応じて onBeardChange で使い分ける。
var beardDirs = ["beard0.bin", "beard1.bin", "beard2.bin", "beard3.bin"];
var animeBeardDirs = ["beard0.bin", "beard1.bin"];
var glassesDirs = ["glasses0.bin", "glasses1.bin", "glasses2.bin", "glasses3.bin", "glasses4.bin"];
var animDirs  = ["anim0", "anim1"];
var lensDirs = ["lens1.bin", "lens2.bin", "lens3.bin"];
var accessoryDirs = ["accessory0.bin", "accessory1.bin"];
var faceanimFiles = ["faceanim0.txt", "faceanim1.txt", "faceanim2.txt", "faceanim3.txt", "faceanim4.txt", "faceanim5.txt", "faceanim6.txt", "faceanim7.txt", "faceanim8.txt"];
var MpFS = {
  prepareResource : (function(dir){
    FS.createPath(
        '/',
        '/temp',
        true,
        true
    );
    FS.createPreloadedFile(
        '/temp',
        'tempface.bin',
        MpConfig["documentPath"] + 'temp/tempface.bin',
        true,
        true
    );
  
    FS.createPath(
        '/',
        '/items/faceanim',
        true,
        false
    );
    faceanimFiles.forEach(function (arg) {
      FS.createPreloadedFile(
        '/items/faceanim',
        arg,
        MpConfig["documentPath"] + 'items/faceanim/'+arg,
        true,
        false
      );
    });
    FS.createPreloadedFile(
        '/items/faceanim',
        'faceanim.txt',
        MpConfig["documentPath"] + 'items/faceanim/faceanim.txt',
        true,
        false
    );

    FS.createPath(
        '/',  
        '/items/face',
        true, 
        false
    );
    faceFiles.forEach(function (arg) {
      FS.createPreloadedFile(
        '/items/face',
        arg,
        MpConfig["documentPath"] + 'items/face/'+arg,
        true, 
        false 
      );
    });

    FS.createPath(
        '/',  
        '/items/hair',
        true, 
        false
    );
    hairDirs.forEach(function (arg) {
      FS.createPreloadedFile(
        '/items/hair',
        arg,
        MpConfig["documentPath"] + 'items/hair/'+arg,
        true,
        false
      );
    });

    FS.createPath(
        '/',
        '/items/hair_anime',
        true,
        false
    );
    animeHairDirs.forEach(function (arg) {
      FS.createPreloadedFile(
        '/items/hair_anime',
        arg,
        MpConfig["documentPath"] + 'items/hair_anime/'+arg,
        true,
        false
      );
    });

    animDirs.forEach(function (arg) {
      FS.createPath(
        '/',
        '/items/anim/'+arg,
        true,
        false
      );
      FS.createPreloadedFile(
        '/items/anim/'+arg,
        'anim.ani2',
        MpConfig["documentPath"] + 'items/anim/'+arg+'/anim.ani2',
        true,
        false
      );
      FS.createPreloadedFile(
        '/items/anim/'+arg,
        'anim.txt',
        MpConfig["documentPath"] + 'items/anim/'+arg+'/anim.txt',
        true,
        false
      );
      FS.createPreloadedFile(
        '/items/anim/'+arg,
        'anim.mp3',
        MpConfig["documentPath"] + 'items/anim/'+arg+'/anim.mp3',
        true,
        false
      );
    });

    FS.createPath(
        '/',  
        '/items/beard',
        true, 
        false
    );
    beardDirs.forEach(function (arg) {
      FS.createPreloadedFile(
        '/items/beard',
        arg,
        MpConfig["documentPath"] + 'items/beard/'+arg,
        true,
        false
      );
    });

    FS.createPath(
        '/',
        '/items/beard_anime',
        true,
        false
    );
    animeBeardDirs.forEach(function (arg) {
      FS.createPreloadedFile(
        '/items/beard_anime',
        arg,
        MpConfig["documentPath"] + 'items/beard_anime/'+arg,
        true,
        false
      );
    });

    FS.createPath(
        '/',
        '/items/glasses',
        true, 
        false
    );
    glassesDirs.forEach(function (arg) {
      FS.createPreloadedFile(
        '/items/glasses',
        arg,
        MpConfig["documentPath"] + 'items/glasses/'+arg,
        true,
        false
      );
    });

    FS.createPath(
        '/',
        '/items/voice',
         true,
         false
    );
    voiceFiles.forEach(function (arg) {
      FS.createPreloadedFile(
        '/items/voice',
        arg+',mp3',
        MpConfig["documentPath"] + 'items/voice/'+arg+'.mp3',
        true,
        false
      );
      FS.createPreloadedFile(
        '/items/voice',
        arg+'.env',
        MpConfig["documentPath"] + 'items/voice/'+arg+'.env',
        true,
        false
      );
    });

    cosmeCheeks.forEach(function (arg) {
        FS.createPath(
          '/',
          '/items/cosme/cheek/'+arg,
          true,
          false
        );
        FS.createPreloadedFile(
          '/items/cosme/cheek/' + arg,
          'cosme.csm',
          MpConfig["documentPath"] + 'items/cosme/cheek/'+arg+'/cosme.csm',
          true,
          false
        );
    });
    cosmeEyes.forEach(function (arg) {
        FS.createPath(
          '/',
          '/items/cosme/eye/'+arg,
          true,
          false
        );
        FS.createPreloadedFile(
          '/items/cosme/eye/' + arg,
          'cosme.csm',
          MpConfig["documentPath"] + 'items/cosme/eye/'+arg+'/cosme.csm',
          true,
          false
        );
    });
    cosmeLips.forEach(function (arg) {
        FS.createPath(
          '/',
          '/items/cosme/lip/'+arg,
          true,
          false
        );
        FS.createPreloadedFile(
          '/items/cosme/lip/' + arg,
          "cosme.csm",
          MpConfig["documentPath"] + 'items/cosme/lip/'+arg+'/cosme.csm',
          true,
          false
        );
    });
    FS.createPath(
      '/',
      '/items/lens',
      true,
      false
    );
    lensDirs.forEach(function (arg) {
      FS.createPreloadedFile(
        '/items/lens',
        arg,
        MpConfig["documentPath"] + 'items/lens/' + arg,
        true,
        false
      );
    });

    FS.createPath(
      '/',
      '/items/accessory',
      true,
      false
    );
    accessoryDirs.forEach(function (arg) {
      FS.createPreloadedFile(
        '/items/accessory',
        arg,
        MpConfig["documentPath"] + 'items/accessory/' + arg,
        true,
        false
      );
    });

  }),
};

// 実写に基づくアバターの元データとなる face[n].bin の n（空文字列を含む）。
// n が 6, 7, 8 または空文字列の場合は実写に基づく。
var photoBasedFaceNumbers = ["", "6", "7", "8"];

// face[n].bin の名前を受け取り、それが実写に基づくものかどうかを判定する。
// name 例: "face.bin"（n は空文字列）, "face0.bin", "face6.bin"
// 実写に基づく場合は true、そうでなければ false を返す。
function isPhotoBasedFace(name) {
  var m = /^face(\d*)\.bin$/.exec(name);
  if (m === null) {
    return false;
  }
  return photoBasedFaceNumbers.indexOf(m[1]) !== -1;
}

// Hair（髪）ボタンを無効化する顔の bin ファイル名のリスト。
// ここに含まれる顔を読み込んだ場合は Hair の UI 部品を不活性化する。
var hairDisabledFaceFiles = ["face4.bin", "face7.bin", "face8.bin"];

// face[n].bin の名前を受け取り、Hair ボタンを無効化すべき顔かどうかを判定する。
// hairDisabledFaceFiles に含まれる場合は true、そうでなければ false を返す。
function isHairDisabledFace(name) {
  return hairDisabledFaceFiles.indexOf(name) !== -1;
}

