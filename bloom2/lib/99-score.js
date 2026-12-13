function perform(){
 songRow=activeAt();key=songRow?.start??-1;
 if(B>=416)return coda();
 if(B>=288&&!songRow)return woundTape();
 if(B<32)return current();
 if(!songRow&&B<64)return overture();
 if(key<96)return geometry();
 if(key<128)return unions();
 if(key<160)return firstRefrain();
 if(key<192)return offerings();
 if(key<224)return rolePlay();
 if(key<256)return absence();
 if(key<288)return argumentsSection();
 if(key<352)return twelve();
 if(key<384)return finalRefrain();
 if(key<404)return primer();
 if(key<416)return eyes();
 opening()
}
