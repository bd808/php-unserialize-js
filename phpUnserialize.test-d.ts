import { expectType } from 'tsd';
import phpUnserialize from './phpUnserialize';

expectType<ReturnType<typeof phpUnserialize>>(phpUnserialize('s:3:"foo";'));
expectType<ReturnType<typeof phpUnserialize>>(phpUnserialize('i:1337;'));
expectType<ReturnType<typeof phpUnserialize>>(phpUnserialize('d:13.37;'));
expectType<ReturnType<typeof phpUnserialize>>(phpUnserialize('b:1;'));
expectType<ReturnType<typeof phpUnserialize>>(phpUnserialize('N;'));
expectType<ReturnType<typeof phpUnserialize>>(phpUnserialize('a:2:{i:0;s:5:"hello";i:1;s:5:"world";}'));
expectType<ReturnType<typeof phpUnserialize>>(phpUnserialize('a:2:{s:5:"hello";i:0;s:5:"world";i:1;}'));
expectType<ReturnType<typeof phpUnserialize>>(phpUnserialize('O:5:"blank":0:{}'));
